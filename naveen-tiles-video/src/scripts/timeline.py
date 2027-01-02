import json,re,soundfile as sf,numpy as np
s=json.load(open('scripts/script.json'))
cues={"overview":["Prepare the","Build the","Install the","Then finish","Follow the order"],
"s01":["Check that","Check level","Then clean"],"s02":["Mark the","dry-lay","and balance"],"s03":["Fill the","take down","and let"],
"s04":["Prime if","seal the","then apply"],"s05":["Measure","add the","Allow it"],"s06":["Key a thin","comb the","and spread"],
"s07":["Apply a","fill the","and set"],"s08":["Place the tile","move it","then use"],"s09":["Measure","cut with","and drill"],
"s10":["Keep traffic","protect the","and wait"],"s11":["Clean the","mix the","and pack"],"s12":["Remove the","inspect joints","and check"],
"qc":["Adhesive coverage","Open time","Flatness","Joints.","Slope","And curing"],"intro":["This is","twelve steps"],"outro":["Better results","Naveen"]}
LEAD,TAIL=0.55,0.8; sr=24000
def gaps(a):
    env=np.convolve(np.abs(a),np.ones(480)/480,'same')>0.012
    idx=np.where(env)[0]; v0,v1=idx[0],idx[-1]; g=[];i=v0
    while i<v1:
        if not env[i]:
            j=i
            while j<v1 and not env[j]: j+=1
            if j-i>0.1*sr: g.append(j/sr)
            i=j
        else: i+=1
    return v0/sr,v1/sr,g
def wpos(txt,i):
    f=lambda u: len(u)+9*len(re.findall(r'[.:]',u))+4*u.count(',')
    return f(txt[:i])/f(txt)
t=0;tl=[];chunks=[]
for k,txt in s.items():
    a,_=sf.read(f'tts/{k}.wav'); d=len(a)/sr
    v0,v1,g=gaps(a); cs=[]
    for c in cues.get(k,[]):
        est=v0+(v1-v0)*wpos(txt,txt.index(c))
        near=[x for x in g if abs(x-est)<1.0 and (not cs or LEAD+x>cs[-1]+0.3)]
        if near: est=min(near,key=lambda x:abs(x-est))
        cs.append(round(float(LEAD+est),3))
    assert cs==sorted(cs) and len(set(cs))==len(cs),(k,cs)
    dur=round(LEAD+d+TAIL,3)
    tl.append(dict(id=k,start=round(t,3),dur=dur,cues=cs,voiceEnd=round(float(LEAD+v1),3)))
    chunks+=[np.zeros(int(LEAD*sr)),a,np.zeros(int(round(dur*sr))-int(LEAD*sr)-len(a))]
    t+=dur
sf.write('out/voice.wav',np.concatenate(chunks),sr)
open('web/timeline.js','w').write('window.TL='+json.dumps(tl)+';window.TOTAL=%.3f;'%t)
for x in tl: print(x['id'],x['start'],x['dur'],x['cues'])
