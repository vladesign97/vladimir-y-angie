"""Mide cuánto suena de verdad cada grabación (LUFS momentáneo máximo) y lo anota en audio/efectos.json: [inicio, duración, nivel].
Con ese dato app.js pone todos los efectos a la misma altura antes de aplicar su volumen: v=1 equivale a -17 LUFS, venga de la toma que venga.
Uso: python3 sonidos/niveles.py   (armar.py lo llama al terminar)"""
import json,os,re,subprocess
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','audio')
def mide(f,ini,dur):
    e=subprocess.run(['ffmpeg','-hide_banner','-nostats','-ss',str(ini),'-t',str(max(dur,.45)),'-i',f,'-af','apad=pad_dur=0.5,ebur128=framelog=info','-f','null','-'],capture_output=True,text=True).stderr
    return max(float(x) for x in re.findall(r' M:\s*(-?[\d.]+)',e))
if __name__=='__main__':
    j=os.path.join(R,'efectos.json');M=json.load(open(j))
    for k,v in M.items():M[k]=[v[0],v[1],round(mide(os.path.join(R,'efectos.mp3'),v[0],v[1]),1)]
    json.dump(M,open(j,'w'));print('niveles',{k:v[2] for k,v in M.items()})
