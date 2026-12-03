import sys,os,numpy as np,subprocess,soundfile as sf
sys.path.insert(0,'/tmp/g9');sys.path.insert(0,'/tmp/k')
from d9b import LI
from kokoro_onnx import Kokoro
k=Kokoro('/tmp/k/kokoro.onnx','/tmp/k/voices.bin');SR=24000
OUT='/tmp/media/g9/s1/short-tests/test1/audio';os.makedirs(OUT,exist_ok=True)
z=lambda t:np.zeros(int(SR*t),dtype=np.float32)
for n in range(int(sys.argv[1]),int(sys.argv[2])):
  for i,(v,t,q,o,a) in enumerate(LI[n],1):
    f=f"{OUT}/g9-s1-t1-set{n}-q{i}.mp3"
    if os.path.exists(f):continue
    num,_=k.create("Number %d."%i,voice=v,speed=0.9,lang='en-gb')
    d,_=k.create(t,voice=v,speed=0.9,lang='en-gb')
    w=np.concatenate([z(.4),num,z(.8),d,z(3.5),d,z(.4)])
    sf.write('/tmp/g9/t.wav',w,SR)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/g9/t.wav','-ac','1','-b:a','56k',f],check=True)
    print(n,i,round(len(w)/SR),flush=True)
