import { Mountains_of_Christmas, Roboto } from 'next/font/google'

const christmasFont = Mountains_of_Christmas({
  subsets: ['latin'],
  weight: '400',
})

const colors = [
  { red: "#8b181d" },
  { green: "#325632" }
]


const secondaryFont = Roboto({
  subsets: ['latin'],
  weight: '400',
})

const page = () => {
  return (
    <main className="h-screen w-screen  overflow-y-auto">
      <div className={`${christmasFont.className} text-[#8b181d]`} >
        <h1 className="p-10 text-6xl  text-center">Merry Christmas</h1>
      </div>
      <div className='text-center text-[#325632] flex items-center justify-center w-full'>
        <p className={`${secondaryFont.className} w-[60%] text-xl`}>May your days be full of joy, laughter, and little surprises… and may the coming year fill you with determination, passion, and discipline to chase every goal you dream of!</p>
      </div>
    </main >
  )
}

export default page
