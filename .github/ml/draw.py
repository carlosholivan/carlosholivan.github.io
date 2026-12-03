"""Step 2 of the word pictures: draws the drawable concepts of a shard with Stable Diffusion 1.5 (DreamShaper 8,
CreativeML OpenRAIL-M) and LCM-LoRA (4 steps) on CPU, all in one look: a soft flat illustration on a white
background. Writes out/<file>.webp (256 px).   Usage: python draw.py <shard> <n>"""
import hashlib, json, os, sys, torch
from common import HERE, ROOT, load_concepts
shard, n = int(sys.argv[1]), int(sys.argv[2])
C = [c for c in load_concepts() if c.get('ok')]
have = set(os.listdir(f'{ROOT}/idiomas/img/words')) if os.path.isdir(f'{ROOT}/idiomas/img/words') else set()
fname = lambda c: hashlib.sha1(c['key'].encode()).hexdigest()[:12] + '.webp'
todo = [c for k, c in enumerate(C) if k % n == shard and fname(c) not in have]
print(len(todo), 'pictures', flush=True)
if not todo: sys.exit()
from diffusers import StableDiffusionPipeline, LCMScheduler
pipe = StableDiffusionPipeline.from_pretrained('Lykon/dreamshaper-8', torch_dtype=torch.float32, safety_checker=None)
pipe.scheduler = LCMScheduler.from_config(pipe.scheduler.config)
pipe.load_lora_weights('latent-consistency/lcm-lora-sdv1-5'); pipe.fuse_lora()
torch.set_num_threads(os.cpu_count())
os.makedirs(f'{HERE}/out', exist_ok=True)
STYLE = 'cute flat vector illustration, children\'s picture dictionary, soft pastel colours, simple clean shapes, centered, plain white background'
NEG = 'text, letters, words, watermark, logo, signature, frame, border, photo, realistic, blurry, deformed, nsfw'
for i, c in enumerate(todo):
    g = torch.Generator().manual_seed(int(hashlib.sha1(c['key'].encode()).hexdigest()[:6], 16))
    img = pipe(f'{c["prompt"] or c["key"]}, {STYLE}', negative_prompt=NEG, num_inference_steps=5, guidance_scale=1.5,
               width=512, height=512, generator=g).images[0]
    img.resize((256, 256)).save(f'{HERE}/out/{fname(c)}', 'WEBP', quality=72, method=6)
    if i % 20 == 0: print(i, '/', len(todo), flush=True)
