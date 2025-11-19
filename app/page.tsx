import Image from "next/image"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Home() {


  return (
    <div className="
    min-h-[100svh] w-full
    bg-[url('/nebula.webp')] bg-cover bg-center bg-no-repeat
    flex flex-col items-center justify-center
    px-6 text-white
  ">
      <Image src="/solaris.png" alt="Software Logo" className="opacity-70 rounded-3xl" width={500} height={300} />

      <Link href="/planetUi">
      
        <Button className="bg-white text-black mt-4 hover:bg-gray-200 hover:scale-105 transition-all duration-300">Enter the Solar System</Button>
      </Link>


      <div className="bg-black p-4 rounded-3xl mt-40">
        <h4>The James Webb Space Telescope's new image of the Red Spider Nebula (Image credit: ESA/Webb, NASA & CSA, J. H. Kastner (Rochester Institute of Technology))
        </h4>
      </div>

      
    </div>
  )



}
