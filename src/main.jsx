
import React, { useState, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { Heart, Sparkles, Volume2, RotateCcw, ArrowRight, Gift, Star } from 'lucide-react';
import './style.css';

const CONFIG = {
  name: 'sayanggg',
  pin: '201026',
  messages: [
    'Halo Sayanggg! Sebelum lanjut, aku mau bilang kalo aku sayanggggg banget sama kamu. Makasiiiii udah jadi kamu dan makasiii juga udah jadi cowo akuuuuuu. Semogaa kamu ngga cape dan ngga bosen ya untuk sama aku terus dan ngingetin akuu. Maaf kalo aku masih sering ngecewain kamu, buat kamu marah, sebel, atau yang lainnya. Semoga kamu sehat terus ya sayangg dan semoga kamu sayang aku terus heheh. Makasi udah hadir di hidup akuuuu. Kaya apa yang udah pernah aku bilang, kalo kamu sesuai doaku banget. Makasi juga audah ngenalin aku ke keluarga kamu yang hangat ituu. Semoga aku beneran bisa jadi salah satu bagian dari kalian yaaa. 💙',

    'Semoga di tahun yang baru ini, hal-hal baik semakin sering datang ke kamuu yaa:3. Semoga langkahmu dimudahkan, mimpi-mimpimu pelan-pelan jadi nyata, semoga semuanya dipermudah, dilancarkan rezekinya, dan kamu selalu punya alasan untuk tersenyum (semoga aku yang jadi alasan itu yaaa:v). Pokoknyaaa kalo ada apa-apa, tolong libatin aku yaa atau minimal kasih tau aku, karena aku ngga mau cuma nemenin kamu di senangnya doang. Setidaknya aku bisa jadi pendengar kamu meskipun ngga bisa bantu apa apa. Btw makasiii udah selalu muji aku cantik. Semoga aku juga bisa tambah cantik dan tambah baik yaaa.',

    'Kalau nanti ada hari yang terasa berat, jangan lupa kalau kamu punya akuuu. Kamu hebat udah bertahan sejauh ini. Aku bakal dukung kamu dan doain kamu terus, selalu!'
  ]
};

function Mascot({ big=false }) {
  return <div className={`mascot ${big?'mascot-big':''}`} aria-label="Maskot biru lucu">
    <span className="ear ear-left"/>
    <span className="ear ear-right"/>
    <span className="cheek cheek-left"/>
    <span className="cheek cheek-right"/>
    <span className="eye eye-left"/>
    <span className="eye eye-right"/>
    <span className="nose"/>
    <span className="smile"/>
    <span className="belly"/>
  </div>;
}

function App(){
  const [stage,setStage]=useState('lock');
  const [pin,setPin]=useState('');
  const [message,setMessage]=useState(0);
  const [sound,setSound]=useState(false);
  const [wrong,setWrong]=useState(false);
  const [spark,setSpark]=useState(0);

  // AUDIO LAGU ASLI
  const audioRef = useRef(null);

  // TOMBOL PLAY / PAUSE
  const toggleSound = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    try {
      if (audio.paused) {
        await audio.play();
      } else {
        audio.pause();
      }
    } catch (error) {
      console.error('Musik gagal diputar:', error);
      alert('Musik belum bisa diputar. Pastikan file penuh.mp3 sudah ada di folder public.');
    }
  };

  const enter=(v)=>{
    if(pin.length<6){
      setPin(pin+v);
      setWrong(false);
    }
  };

  const unlock=()=>{
    if(pin===CONFIG.pin){
      setStage('hello');
      setWrong(false);
    }else{
      setWrong(true);
      setPin('');
    }
  };

  const reset=()=>{
    setStage('lock');
    setPin('');
    setMessage(0);
    setWrong(false);
    setSpark(spark+1);
  };

  const next=()=>{
    if(message<CONFIG.messages.length-1){
      setMessage(message+1);
    }else{
      setStage('final');
    }
  };

  return <main className="page">

    {/* LAGU MENUa BERSAMA */}
    <audio
      ref={audioRef}
      src="/penuh.mp3"
      loop
      preload="auto"
      onPlay={()=>setSound(true)}
      onPause={()=>setSound(false)}
    />

    <div className="sky-glow glow-a"/>
    <div className="sky-glow glow-b"/>

    <header>
      <a className="brand" href="#" onClick={e=>{
        e.preventDefault();
        reset();
      }}>
        <span className="brand-mark">
          <Heart size={15}/>
        </span>
        blue bloom
      </a>

      <button className="sound" onClick={toggleSound} aria-label="Toggle sound">
        <Volume2 size={17}/>
        <span>{sound?'sound on':'sound off'}</span>
      </button>
    </header>

    <div className="floaties" aria-hidden="true">
      {Array.from({length:16},(_,i)=>
        <span key={i} style={{'--i':i}}>✦</span>
      )}
    </div>

    <section className="content" key={stage+message+spark}>

      {stage==='lock' && <div className="panel lock-panel">
        <div className="eyebrow">
          <Sparkles size={14}/> a tiny surprise for you
        </div>

        <Mascot big/>

        <h1>halo, {CONFIG.name}!</h1>

        <p className="sub">
          ada kejutan kecil nih ♡<br/>
          coba masukkan password dulu yaa
        </p>

        <div className="pin-dots">
          {[0,1,2,3,4,5].map(i=>
            <span key={i} className={pin.length>i?'filled':''}>
              {pin.length>i?'♥':''}
            </span>
          )}
        </div>

        {wrong&&<p className="error">
          ehh, belum tepat. coba sekali lagi yaa!
        </p>}

        <div className="keypad">
          {['1','2','3','4','5','6','7','8','9','⌫','0','↵'].map(k=>
            <button
              key={k}
              className={k==='↵'?'key enter-key':'key'}
              onClick={()=>
                k==='⌫'
                  ?setPin(pin.slice(0,-1))
                  :k==='↵'
                    ?unlock()
                    :enter(k)
              }
            >
              {k}
            </button>
          )}
        </div>

        <button className="text-link" onClick={unlock}>
          lupa? coba buka kejutan <ArrowRight size={13}/>
        </button>

        <small className="hint">
          petunjuk: tanggal spesial kita ♡
        </small>
      </div>}

      {stage==='hello' && <div className="panel reveal-panel">
        <div className="eyebrow">
          <Sparkles size={14}/> password accepted
        </div>

        <Mascot big/>

        <div className="burst">WAAAAH!</div>

        <h1>berhasil dibukaaa!</h1>

        <p className="sub">
          ternyata kamu inget passwordnya hehe
        </p>

        <button className="primary" onClick={()=>setStage('letter')}>
          tap to open <Heart size={16}/>
        </button>
      </div>}

      {stage==='letter' && <div className="panel letter-panel">
        <div className="eyebrow">
          <Star size={14}/> a note from my heart
        </div>

        <h1>HAPPY NEW YEAR<br/>SAYANGGG!</h1>

        <div className="letter-top">
          <Mascot/>
          <span>dear, my favorite human ♡</span>
        </div>

        <article className="letter">
          {CONFIG.messages[message]}
        </article>

        <div className="progress">
          <span style={{
            width:`${(message+1)/CONFIG.messages.length*100}%`
          }}/>
        </div>

        <div className="letter-footer">
          <small>{message+1} / {CONFIG.messages.length}</small>

          <button className="primary" onClick={next}>
            {message===CONFIG.messages.length-1
              ?'one last thing'
              :'next surprise'}
            <ArrowRight size={15}/>
          </button>
        </div>
      </div>}

      {stage==='final' && <div className="panel final-panel">
        <div className="eyebrow">
          <Gift size={14}/> one last little thing
        </div>

        <Mascot big/>

        <h1>LET'S MAKE<br/>2027 UNFORGETTABLE!</h1>

        <p className="sub">
          semoga tahun ini dan seterusnya lebih banyak yang bisa kita coba dan lakuin bareng-bareng. semogaa kita bisa sama sama terus yaa sayangggg
        </p>

        <div className="final-note">
          i love you, always
          <Heart size={16} fill="currentColor"/>
        </div>

        <button className="primary" onClick={reset}>
          replay <RotateCcw size={15}/>
        </button>
      </div>}

    </section>

    <footer>
      made with <Heart size={12} fill="currentColor"/>
      and a little bit of magic <span>✧</span>
    </footer>
  </main>;
}

createRoot(document.getElementById('root')).render(<App/>);
