"""El cielo que se refleja en el vidrio, como en una bola de espejo."""
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G
rng=np.random.default_rng(7);sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
# cielo en bola de espejo
n=256;y,x=np.mgrid[0:n,0:n]/(n-1)*2-1;r=np.hypot(x,y);el=1-np.clip(r,0,1)
def fb(s0):
    o=0
    for s,a in((s0,.55),(s0/2,.28),(s0/4,.13),(s0/8,.06)):u=G(rng.standard_normal((n,n)),s,mode='wrap');o=o+a*u/u.std()
    return o
c=np.stack([.38+.34*r**2,.60+.24*r**2,.86+.06*r**2],2);nu=sm(.1,1.5,fb(22))[...,None];c=c*(1-nu)+np.array([1.,.985,.96])*nu
sun=np.exp(-((x+.50)**2+(y+.70)**2)/.12)[...,None];c=c+sun*np.array([.5,.45,.34])
ang=np.arctan2(y,x);pal=np.zeros((n,n))                          # hojas de palma al borde, muy suaves
for a0 in(.35,.75,1.15,2.5,2.85):
    da=np.angle(np.exp(1j*(ang-a0)));fr=.55+.45*np.sin(da*170+r*60);pal=np.maximum(pal,sm(.30,.02,abs(da))*sm(.52+.6*abs(da),.72,r)*(.55+.45*fr))
pal=G(pal,1.1)[...,None];c=c*(1-.78*pal)+np.array([.10,.16,.09])*.78*pal
hz=sm(.86,.97,r)[...,None];c=c*(1-hz)+np.array([.62,.52,.38])*hz
Image.fromarray((np.clip(c/1.5,0,1)*255).astype('uint8')).save('assets/bot-cielo.webp',quality=88)
