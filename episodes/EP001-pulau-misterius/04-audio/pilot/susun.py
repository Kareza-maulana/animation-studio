import numpy as np,os
from pathlib import Path
os.chdir(Path(__file__).resolve().parent)
from scipy.io import wavfile
from scipy import signal
rate=48000
def load(x):
 r,a=wavfile.read('sumber/'+x+'.wav');assert r==rate;return a.astype(float)/32768
v=load('narator-a');v2=load('narator-b');ocean=load('laut')
t=np.arange(rate*22)/rate
def smooth(u):return .5-.5*np.cos(np.pi*np.clip(u,0,1))
def ramp(x,a,b):return smooth((t-a)/(b-a))*x
mix=ocean*10**(11/20)*(1-.7*smooth((t-4)/.8)+.6*smooth((t-8.65)/.7))[:,None]
bed=mix.copy()
voice=np.zeros_like(mix)
def part(source,a,b,start,gain=1):
 x=source[int(a*rate):int(b*rate)]
 d=int(rate*start);r=np.arange(len(x))/rate
 x=x*smooth(r/.045)[:,None]*smooth((b-a-r)/.05)[:,None]
 mix[d:d+len(x)]+=x*gain
 voice[d:d+len(x)]+=x*gain
part(v,0,3.96,0)
part(v,9.12,12.5,4.05)
part(v,12.53,15.38,11.89)
part(v,15.48,18.79,15.48)
part(v2,19.01,21.93,19.01,.93)
rng=np.random.default_rng(824)
def sound(start,dur,hz,vol,offset=0,pan=0,fade=.03,kind='wind'):
 n=int(rate*dur);tt=np.arange(n)/rate;z=rng.standard_normal(n)
 if kind=='wood':
  z=.56*np.sin(tt*hz*6.28)+.28*np.sin(tt*hz*1.48*6.28)+.3*z*np.exp(-tt*145)
  z*=np.exp(-tt*24)
 else:
  z=signal.sosfilt(signal.butter(3,[hz,hz*2.7],btype='bandpass',fs=rate,output='sos'),z)
  z/=np.std(z)
  z*=smooth(tt/fade)*smooth((dur-tt)/(dur-fade))
 d=int(start*rate)
 mix[d:d+n]+=z[:,None]*np.array([1-pan,1+pan])*vol
sound(0,4.5,51,.013,fade=.3)
sound(3.73,1.5,145,.024,fade=.39)
sound(4.48,4.83,46,.015,fade=1.2)
sound(6.11,3.35,310,.008,fade=1.4)
sound(7.82,.38,177,.072,kind='wood')
sound(8.06,.27,140,.066,kind='wood')
sound(8.95,6.75,52,.009,fade=.43)
sound(9,3.38,1280,.005,fade=.51)
sound(15.75,.28,113,.051,kind='wood')
sound(16.36,.31,91,.066,kind='wood')
sound(16.68,.72,320,.025,fade=.28)
sound(17.39,.28,211,.058,kind='wood')
sound(17.44,.6,562,.02,fade=.045)
sound(17.49,.5,114,.025,fade=.03)
fade=smooth(t/.13)[:,None]*smooth((22-t)/.48)[:,None]
for name,layer in [('vo-pilot',voice),('ambience',bed),('sfx',mix-voice-bed)]:
 wavfile.write(name+'.wav',rate,(layer*fade).astype('float32'))
mix*=smooth(t/.13)[:,None]*smooth((22-t)/.48)[:,None]
mix=np.tanh(mix*1.9)*.98
wavfile.write('mix-verifikasi.wav',rate,(mix*32767).astype('int16'))
