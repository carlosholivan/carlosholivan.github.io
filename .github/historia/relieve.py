"""Makes the shaded relief maps of images/historia.

usage: python3 relieve.py [names]   in a folder with ne/ (Natural Earth ne_10m_land.shp and ne_10m_lakes.shp) and an empty tiles/
Heights: Terrain Tiles (Mapzen, on AWS open data). The images are left in out/, in Web Mercator."""
import math,struct,os,sys,concurrent.futures as cf,urllib.request
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
def tx(lon,z):return (lon+180)/360*2**z*256
def ty(lat,z):s=math.radians(lat);return (1-math.log(math.tan(s)+1/math.cos(s))/math.pi)/2*2**z*256
def tile(a):
    z,x,y=a;p=f'tiles/{z}_{x}_{y}.png'
    if not os.path.exists(p):
        for k in range(4):
            try:
                b=urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x%2**z}/{y}.png',timeout=30).read();open(p,'wb').write(b);break
            except Exception as e:
                if k==3:raise
    return a,np.asarray(Image.open(p).convert('RGB')).astype(np.float32)
def elev(box,z):
    w,s,e,n=box;X0,X1,Y0,Y1=[int(round(v)) for v in(tx(w,z),tx(e,z),ty(n,z),ty(s,z))]
    ts=[(z,x,y) for x in range(X0//256,(X1-1)//256+1) for y in range(Y0//256,(Y1-1)//256+1)]
    ox,oy=X0//256*256,Y0//256*256
    A=np.zeros((((Y1-1)//256+1)*256-oy,((X1-1)//256+1)*256-ox),np.float32)
    with cf.ThreadPoolExecutor(12) as ex:
        for (z_,x,y),t in ex.map(tile,ts):
            A[y*256-oy:y*256-oy+256,x*256-ox:x*256-ox+256]=t[...,0]*256+t[...,1]+t[...,2]/256-32768
    return A[Y0-oy:Y1-oy,X0-ox:X1-ox],X0,Y0
def shp(path):
    b=open(path,'rb').read();i=100;out=[]
    while i<len(b):
        n=struct.unpack('>i',b[i+4:i+8])[0]*2;r=b[i+8:i+8+n];i+=8+n
        t=struct.unpack('<i',r[:4])[0]
        if t not in(3,5):continue
        bb=struct.unpack('<4d',r[4:36]);np_,nq=struct.unpack('<2i',r[36:44]);ps=list(struct.unpack(f'<{np_}i',r[44:44+4*np_]))+[nq]
        P=np.frombuffer(r,'<f8',nq*2,44+4*np_).reshape(-1,2);out.append((bb,[P[ps[k]:ps[k+1]] for k in range(np_)]))
    return out
def ramp(v,stops):
    xs=[s[0] for s in stops];return np.stack([np.interp(v,xs,[s[1][k] for s in stops]) for k in range(3)],-1)
# west, south, east, north; zoom of the heights; how much the relief is raised; JPEG quality. The boxes are also in js/historia-mapa-indice.js
MAPS={
    'mundo':((-180,-58,180,74),4,14,76),'oeste':((-14,29.5,20,52.5),7,3,72),'iberia':((-10.6,34.6,5.2,44.6),8,2.2,74),
    'asia':((42,-14,150,56),5,8,72),'oriente':((22,12,66,43),6,4.5,72),'mediterraneo':((-11,24,46,56),6,4.5,70),'islam':((-12,0,92,52),5,8,72),'india':((60,3,102,39),6,4.5,72),'china':((72,16,137,54),6,4.5,66),
    'japon':((122,28,148,46.5),7,3,70),'sudeste':((88,-13,156,30),6,4.5,66),'estepa':((-12,18,146,64),5,8,68),'africaancha':((-60,-39,92,41),5,8,62),'africa':((-20,-36,55,38),5,8,74),'mesoamerica':((-108,11,-81,26),7,3,70),
    'sudamerica':((-130,-57,5,16),5,8,62),'mexico':((-125,5,-70,36),6,4.5,68),'andes':((-84,-42,-56,12),6,4,72),'norteamerica':((-170,14,-50,74),5,8,68),'europa':((-26,33,62,71),5,8,74),'australia':((108,-47,180,2),5,8,72),'oceania':((84,-48,180,4),5,8,68)}
def make(name,box,z,scale,q):
    A,X0,Y0=elev(box,z);H,W=A.shape
    ss=2;m=Image.new('L',(W*ss,H*ss));d=ImageDraw.Draw(m)
    for f,val in [('ne/ne_10m_land.shp',255)]+([('ne/ne_10m_lakes.shp',0)] if name!='iberia' else []):
        for bb,parts in shp(f):
            if bb[2]<box[0] or bb[0]>box[2] or bb[3]<box[1] or bb[1]>box[3]:continue
            if val==0 and (bb[2]-bb[0])*(bb[3]-bb[1])<0.05:continue
            for p in parts:
                lat=np.radians(np.clip(p[:,1],-85,85));x=(p[:,0]+180)/360*2**z*256-X0;y=(1-np.log(np.tan(lat)+1/np.cos(lat))/math.pi)/2*2**z*256-Y0
                d.polygon(list(zip((x*ss).tolist(),(y*ss).tolist())),fill=val)
    m=m.resize((W,H),Image.LANCZOS);M=np.asarray(m).astype(np.float32)/255
    # relief shading, lit from the north west
    lat=np.degrees(np.arctan(np.sinh(math.pi*(1-2*(np.arange(H)+Y0)/(2**z*256)))))
    mpp=(156543.03/2**z*np.cos(np.radians(lat)))[:,None]
    E=np.where(M>.5,np.maximum(A,0),A*.35)
    k=scale
    gy,gx=np.gradient(E);gx=gx/mpp*k;gy=gy/mpp*k
    nrm=np.sqrt(gx*gx+gy*gy+1);az=math.radians(315);al=math.radians(45)
    sh=(math.sin(al)-(gx*math.sin(az)-gy*math.cos(az))*math.cos(al))/nrm
    sh=np.clip(sh/math.sin(al),0.35,1.5)
    land=ramp(np.maximum(A,0),[(0,(203,207,168)),(200,(216,212,172)),(600,(226,213,172)),(1000,(214,190,146)),(1600,(190,160,122)),(2300,(192,168,140)),(3400,(196,180,160)),(4600,(222,214,204)),(5600,(246,244,240))])
    sea=ramp(np.minimum(A,0),[(-5500,(74,108,130)),(-3000,(92,128,148)),(-1000,(118,152,166)),(-200,(146,176,182)),(0,(172,196,194))])
    land=np.clip(land*(0.25+0.75*sh)[...,None],0,255);sea=np.clip(sea*(0.75+0.25*sh)[...,None],0,255)
    # darker water at the coast, as in engraved maps
    glow=np.asarray(m.filter(ImageFilter.GaussianBlur(5))).astype(np.float32)/255
    sea=sea*(1-0.22*glow[...,None])
    img=land*M[...,None]+sea*(1-M[...,None])
    im=Image.fromarray(img.astype(np.uint8));os.makedirs('out',exist_ok=True);im.save(f'out/{name}.jpg',quality=q,optimize=True,progressive=True)
    print(name,W,H,os.path.getsize(f'out/{name}.jpg')//1024,'KB')
if __name__=='__main__':
    for n in sys.argv[1:] or MAPS: make(n,*MAPS[n])
