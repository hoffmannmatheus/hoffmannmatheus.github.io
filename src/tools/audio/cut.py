"""Cut, clean and encode field recordings. usage: cut.py NPYDIR OUTDIR (arrays: float32 mono 32 kHz)"""
import sys,av,json,numpy as np
from scipy.signal import stft,istft
from scipy.ndimage import gaussian_filter
d,out=sys.argv[1:3]; SR=32000
C=[ # name, src, t0, t1, lo, hi, gate strength
("curicaca1","curicaca_f",.5,8.75,1100,7300,1),("curicaca2","curicaca_b",.4,.95,1300,9500,1),("curicaca3","curicaca_b",2.38,2.95,1300,9500,1),
("sabia1","sabia_c",4.3,8.9,1000,6800,1),("sabia2","sabia_c",9.7,14.9,1000,6800,1),
("bemtevi1","bemtevi_b",.45,2.5,900,11000,1),("bemtevi2","bemtevi_b",8.6,10,900,11000,1),
("ticotico1","ticotico_c",2.45,4.5,2600,8000,1),
("gralha1","gralha_a",4.6,9.6,900,10500,1),("gralha2","gralha_a",22.95,26.3,900,10500,1),
("tiriva1","tiriva_a",.2,2.15,1500,11500,1),("tiriva2","tiriva_b",4.5,5.7,1800,11500,1),
("grimpeiro1","grimpeiro_a",1,2.75,3600,9000,1.3),("grimpeiro2","grimpeiro_b",2.2,4.2,3600,8000,1),
("quero1","quero_a",.6,5.35,900,11500,1),("gaviao1","gaviao_c",1.35,4.3,1100,11500,1),
("asabranca1","asabranca_b",1.4,7.2,380,1050,1),("trinca1","trinca_a",.6,1.65,1500,5000,1),
("bacurau1","bacurau_a",2.6,3.8,850,2900,1),("bacurau2","bacurau_a",5.2,6.5,850,2900,1),
("coruja1","coruja_a",4.8,6.7,500,1300,1),("coruja2","coruja_b",1.4,3.2,500,1300,1),
("ras","cuvieri_b",.3,12.2,250,3200,.6),("grilos","grilo_b",.15,5.35,3000,8200,.35)]
LOOP={"ras","grilos"}
def enc(x,p):
    c=av.open(p,"w",format="mp3"); s=c.add_stream("libmp3lame",rate=SR); s.bit_rate=72000; s.layout="mono"
    f=av.AudioFrame.from_ndarray((np.clip(x,-1,1)*32767).astype("<i2")[None],format="s16",layout="mono"); f.sample_rate=SR
    r=av.AudioResampler(format=s.format.name,layout="mono",rate=SR)
    for g in r.resample(f):
        for q in s.encode(g): c.mux(q)
    for q in s.encode(None): c.mux(q)
    c.close()
meta={}
for n,src,a,b,lo,hi,k in C:
    x=np.load(f"{d}/{src}.npy"); f,t,Z=stft(x,SR,nperseg=1024,noverlap=768); M=abs(Z)
    nf=np.percentile(M,25,axis=1,keepdims=True)
    G=np.clip((M-nf*2.2*k)/(M+1e-9),0,1); G=np.clip(gaussian_filter(G,(.8,1.2))*1.3,0,1)
    if n in LOOP: G=np.ones_like(G)
    bp=1/(1+(lo/np.maximum(f,1))**14)/(1+(f/hi)**24); _,y=istft(Z*G*bp[:,None],SR,nperseg=1024,noverlap=768)
    y=y[int(a*SR):int(b*SR)]
    if n in LOOP:
        w=int(.8*SR); r=np.linspace(0,1,w); h=y[:w]*np.sqrt(r)+y[-w:]*np.sqrt(1-r); y=np.concatenate([h,y[w:-w]])
    else:
        w=int(.04*SR); e=np.linspace(0,1,w); y[:w]*=e; y[-w*2:]*=np.linspace(1,0,w*2)
    y=y/np.percentile(abs(y),99.95)*.7; y=np.tanh(y); enc(y,f"{out}/{n}.mp3")
    act=abs(y)>.05; print(f"{n:11s} {len(y)/SR:5.2f}s rms {np.sqrt((y**2).mean()):.3f} active {act.mean():.2f}")
