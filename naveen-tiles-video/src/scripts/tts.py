import json,sys,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('tts/kokoro-v1.0.onnx','tts/voices-v1.0.bin')
s=json.load(open('scripts/script.json'))
for key,t in s.items():
    a,sr=k.create(t,voice=sys.argv[1],speed=0.97,lang='en-us')
    sf.write(f'tts/{key}.wav',a,sr); print(key,round(len(a)/sr,2),flush=True)
