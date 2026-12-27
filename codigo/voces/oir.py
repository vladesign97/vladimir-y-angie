"""Transcribe cada toma con tiempos por palabra, sin red. Uso: python3 voces/oir.py"""
import glob,json,os,subprocess
import numpy as np
os.environ['HF_HUB_OFFLINE']='1'
from faster_whisper import WhisperModel
m=WhisperModel('deepdml/faster-whisper-large-v3-turbo-ct2',device='cpu',compute_type='int8',local_files_only=True)
out={}
for f in sorted(glob.glob(''+(__import__('sys').argv[1:] or ['voces/tomas/*.mp3'])[0]+'')):
    s,i=m.transcribe(np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True,check=True).stdout,np.float32),language='es',word_timestamps=True,beam_size=5)
    W=[(round(w.start,2),round(w.end,2),w.word.strip(),round(w.probability,2)) for x in s for w in x.words]
    out[os.path.basename(f)[:-4]]=W
    print(os.path.basename(f),round(i.duration,2),' '.join(w[2] for w in W),'| min',min(w[3] for w in W))
json.dump(out,open('voces/tomas/palabras.json' if len(__import__('sys').argv)<2 else 'voces/dialogos.json','w'),ensure_ascii=False)
