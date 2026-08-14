import { useState, useEffect } from "react"; 

const App = () => {

  //useState hook to store the current time
  const [time, setTime] = useState(new Date());

  //useEffect hook to update the time every second
  useEffect(() => {
    const timer = setInterval(() => { //timer variable to store the interval ID - updates the time state every second
      setTime(new Date()); //update the time state with the current time
    }, 1000); //set the interval to 1 second (1s=1000ms)

    return () => clearInterval(timer); //cleanup function to clear the interval when the component unmounts
  })

  const formatTime = (date) => date.toLocaleTimeString("en-UK", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }); //function to format the time in a readable format{

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black
      via-zinc-950 to to-black overflow-hidden">

        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-purple-600/40 rounded-full
        blur-[160px]"></div>

        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-red-900/80 rounded-full
        blur-[160px]"></div>



        { /* Clock Card */ }
        <div className="relative z-10 px-14 py-10 rounded-[32px] bg-zinc-900/60 backdrop-blur-x1
          border border-white/10 shadow-[0_0_80px_rgba(168,85,247,0.35)]">

        { /* GLOW layer */ }
        <div className="absolute inset-0 rounded-[32px] bg-gradient-to-r *
        from-purple-500/20 via-pink-500/30 to-red-500/20 blur-2x1 -z-10"></div>

        <h1 className="text-6x1 md:text-7x1 text-center font-mono tracking-[0.3em] text-transparent 
        bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 
        drop-shadow-[0_0_25px_rgba(236,72,153,0.6)]">
          {formatTime(time)}
        </h1>

        <p className="mt-6 text-center text-xs uppercase tracking-widest bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
          Eebra's Digital Clock
        </p>
        
      </div>
    </div>
  );
};

export default App;