import Image from "next/image";
import "tailwindcss"
export default function Home() {
  return (
  <div className=" " >
      <header className="bg-slate-50 w-full h-18 flex justify-between px-30 items-center sticky top-0">
      <div className="flex gap-5 self-center-safe"><h1 className="text-3xl"><b>CodeAlone</b></h1>
        <div className="flex flex-col gap-2">
          <div className="bg-yellow-400 w-15 h-2 rounded-full"></div>
          <div className="bg-yellow-400 w-15 h-2 rounded-full"></div>
          <div className="bg-yellow-400 w-15 h-2 rounded-full"></div>
        </div>
      </div>
      <div className="flex gap-10 items-center">
        <a href="">Home</a>
        <a href="">Courses</a>
        <a href=""><div className="text-white text-xl  bg-blue-400 w-25 h-12 flex items-center justify-center rounded-2xl hover:bg-blue-500 transition"><b>Login</b></div></a>
      </div>
      </header>
      <div className="bg-blue-100 w-full h-1 sticky top-18">
      </div>
      <main className="from-blue-100 to-blue-300 bg-linear-0 w-full h-60 flex flex-col items-center py-7 gap-4">
        <h1 className="text-5xl "><b>Mulai Coding Bersama Kami</b></h1>
        <div className="gap-1 text-center">
        <p className="text-xl">CodeSmart sama sekali tidak memiliki pelajaran apapun untukmu yang bisa dipelajari!</p>
        <p className="text-xl">Bergabunglah bersama kami untuk meningkatkan ilmu coding anda dengan belajar sendiri</p>
        </div>
        <a href="">
          <div className="bg-blue-500 w-50 border-2 hover:bg-yellow-400 transition h-14 rounded-full text-xl flex justify-center items-center">
          <h1><b>Jelajahi Kursus</b></h1>
        </div>
        </a>
      </main>
      <div className="h-1 w-full bg-gray-800"></div>
      <div className="bg-gray-200 w-full h-140 gap-10 justify-center">
        <div className="grid grid-cols-3 px-60 py-20 drop-shadow-lg">
          <div className="w-65 h-80 bg-yellow-300 px-3 py-10 flex flex-col gap-5 items-center rounded-lg border-4 hover:shadow-xl hover:-translate-y-2 transition-all">
            <b className="text-[38px]">Noob</b>
            <p className="text-center text-[14px]">Kami tidak akan mengajarmu hingga menjadi ahli, belajar sendiri sana</p>
            <div className="bg-green-300 w-30 h-10 flex justify-center items-center rounded-xl border-3"><p className="text-3xl ">0.99$</p></div>
          </div>
          <div className="w-65 h-80 to-blue-600 from-blue-500 bg-linear-0 rounded-lg border-4 hover:shadow px-3 py-8 flex flex-col gap-5  items-center -xl hover:-translate-y-2 transition-all">
            <div className="flex items-center gap-3">
              <b className="text-[45px]">Pro</b> 
              <div className="bg-yellow-400 w-10 h-2 rounded-full"></div>
            </div>
            <p className="text-center text-[14px]">Kami akan mengingatkanmu untuk belajar mandiri tiap bulan</p>
            <div className=" mt-5 to-green-500 bg-linear-0 from-green-300 w-30 h-10 flex justify-center items-center rounded-xl border-3"><p className="text-3xl ">9.99$</p></div>
          </div>
          <div className="w-65 h-80 from-gray-700 to-gray-400 bg-linear-45 rounded-lg border-4 border-yellow-400 hover:shadow-xl hover:-translate-y-2 transition-all px-3 py-8 flex flex-col gap-5  items-center -xl ">
            <div className="flex items-center gap-3">
              <b className="text-[45px]">WOW</b>
              <div className="flex flex-col gap-1.5"><div className="bg-yellow-400 w-10 h-2 rounded-full"></div><div className="bg-yellow-400 w-10 h-2 rounded-full"></div><div className="bg-yellow-400 w-10 h-2 rounded-full"></div></div>
              
            </div>
            <p className="text-center text-[14px]">Kami akan mengingatkanmu untuk belajar mandiri tiap minggu agar kamu lebih semangat :D</p>
            <div className=" to-gray-700 border-white bg-linear-0 from-gray-900 w-30 h-10 flex justify-center items-center rounded-xl border-3"><p className="text-3xl text-white "><b>99.99$</b></p></div>
          </div>

        </div>

      </div>
  </div> 
  );
}
