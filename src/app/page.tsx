"use client"
import {QRCodeSVG} from 'qrcode.react';
import { FaUpload } from 'react-icons/fa';
import { useRef, useState } from 'react';
import html2canvas from 'html2canvas';

export default function Home() {

  const [linkValue, setLinkValue] = useState<string>('');
  const [fgColor, setFgColor] = useState<string>('#000000')
  const [bgColor, setBgColor] = useState<string>('#ffffff')
  const [logoURL, setLogoURL] = useState<string>('');
  const [size, setSize] = useState<number>(38)
  const qrCodeRef = useRef<HTMLDivElement>(null);

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => {
        if (reader.result) {
          setLogoURL(reader.result as string);
        }
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDownload = async () => {
    console.log(qrCodeRef)
    if (!qrCodeRef.current) {
      console.log("Sem Referencia")
      return
    };
    const canvas = await html2canvas(qrCodeRef.current)
    if(!canvas) 
    {
      console.log("Sem Canvas")
      return
    }
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = "qrcode.png";
    link.click()

  }

  return (
    <main className="p-50 justify-items-center w-screen h-screen bg-gradient-to-b from-white to-blue-300">
      <section className="relative p-7">
        <h1 className='font-bold text-center text-[32px]'>Gere e customize QR Codes <span className='text-purple-700'>dinâmicos</span></h1>
      </section >
      <section className='bg-[#F6F3FA] p-8 border-0 rounded-[12px] flex gap-[12px] w-200 shadow-md shadow-gray-400'>
        {/* QR code Generation */}
        <div className="bg-white p-7 border-0 rounded-[18px] w-1/2 space-y-5">
          {/* Link Input */}
          <div className='flex flex-col gap-2'>
            <label className="text-[17px] font-bold" htmlFor="link">Digite seu Link</label>
            <input className="p-2 border-[1px] border-gray-200 rounded-sm w-full focus:outline-purple-400 " type="text" id="link" placeholder="Seu link aqui" onChange={(e) => (setLinkValue(e.target.value))}/>
          </div>
          {/* Previwer */}
          <div className='flex flex-col items-center justify-center gap-3'>
              <p className="text-[17px]">
                QR Code Previwer
              </p>
              <div ref={qrCodeRef}>
                <QRCodeSVG
                value={linkValue}
                title={linkValue}
                size={128}
                bgColor={bgColor}
                fgColor={fgColor}
                {...(logoURL !== '' && {
                  imageSettings: {
                    src: logoURL,
                    x: undefined,
                    y: undefined,
                    height: size,
                    width: size,
                    opacity: 1,
                    excavate: true,
                    crossOrigin: 'anonymous'
                  }
                })}
              /></div>
          </div>
        </div>
        {/* QR code Customization */}
        <div className="flex flex-col bg-white justify-between p-7 border-0 rounded-[18px] w-1/2">
          {/* Cores */}
          <div className="flex flex-col gap-2 ">
                <h3 className="text-[17px] font-bold" >Cores</h3>
                <div className='flex gap-1 items-center justify-between'>
                  <label className="text-[15px] font-sans" htmlFor='fgColor'>Principal</label>
                  <input className='h-10 w-18 cursor-pointer' type="color" id="fgColor" onChange={(e) => (setFgColor(e.target.value))}></input>
                  <label className="text-[15px] font-sans" htmlFor='bgColor'>Secundaria</label>
                  <input className='h-10 w-18 cursor-pointer' type="color" id="bgColor" onChange={(e) => (setBgColor(e.target.value))}></input>
                </div>
          {/* Configuração Logo */}
          </div>
          <div className="flex flex-col gap-3">
          <h3 className="text-[17px] font-bold">Logo</h3>
          <div className='flex flex-col gap-2'>
            <label className="text-[15px] font-sans" htmlFor='logo'>Insira sua Logo</label>
            <input className='opacity-0 absolute z-2 cursor-pointer h-17' type="file" id="logo" accept='image/*' onChange={handleLogoChange}/>
            <button className='flex relative z-1 bg-purple-600 rounded-2xl items-center text-white p-1 w-full' >
              <FaUpload className='mx-10'/>
              Escolher Arquivos
            </button>
          </div>
          <div className='flex flex-col gap-2'>
            <label className="text-[15px] font-sans" htmlFor='logoSize'>Tamanho da Logo</label>
            <select className='flex p-3 bg-gray-200 rounded-2xl items-center w-full pr-3' value={size} onChange={(e) => (setSize(Number(e.target.value)))}>
              <option value="24">24px x 24px</option>
              <option value="38">38px x 38px</option>
              <option value="52">52px x 52px</option>
            </select>
          </div>
          <button className='flex relative p-2 bg-purple-600 rounded-2xl justify-center text-white w-full' onClick={handleDownload}>
            Baixar QR Code
          </button>
          </div>
        </div>
      </section>
    </main>
  );
}
