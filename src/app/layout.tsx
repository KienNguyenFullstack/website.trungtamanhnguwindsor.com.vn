'use client';
import { Skeleton } from "@/components/ui/skeleton"
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { pathtoPage } from "@/utils/common";
import { pageLibary, pageRemember, pageStudent, pageTeacher, pathTagofPage, show } from "@/utils/tool";
import FooterStudent from "@/partials/FooterStudent";


const DyamicSlide = dynamic(() => import('@/partials/Slide'), {
  ssr: false,
  loading: () => <Skeleton className='min-md:h-[500px] my-6 w-full' />
})
const DyamicHeader = dynamic(() => import('@/partials/Header'), {
  ssr: false,
  loading: () => <div className="h-[100px] max-md:my-6 w-[90%] m-auto">
    <Skeleton className="h-full w-full" />
  </div>
})

const DyamicHeaderTeacher = dynamic(() => import('@/partials/HeaderTeacher'), {
  ssr: false,
})

const DyamicNavLib = dynamic(() => import('@/partials/NavLibary'), {
  ssr: false,
})

const DyamicHeaderLibary = dynamic(() => import('@/partials/HeaderLibary'), {
  ssr: false,
})

const DyamicNavbarStudentSub = dynamic(() => import('@/partials/NavbarStudentSub'), {
  ssr: false,
  loading: () => <Skeleton className='h-[1000px] w-[20%]' />

})

const DyamicHeaderRemember = dynamic(() => import('@/partials/HeaderRemember'), {
  ssr: false,
})

const DyamicLibaryTitle = dynamic(() => import('@/containers/components/LibaryTitle'), {
  ssr: false,
})

const DyamicHeaderStudent = dynamic(() => import('@/partials/HeaderStudent'), {
  ssr: false,
  loading: () => <div className="flex flex-col">
    <Skeleton className="h-[80px] w-full" />
    <Skeleton className="h-[200px] w-full" />
  </div>
})

const DyamicHeaderStudentSub = dynamic(() => import('@/partials/HeaderStudentSub'), {
  ssr: false,
  loading: () => <Skeleton className="h-[48px] w-[1200px]" />
})

const DyamicFooter = dynamic(() => import('@/partials/Footer'), {
  ssr: false,
  loading: () => <Skeleton className="h-[500px] w-full" />
})

const DyamicNavbar = dynamic(() => import('@/partials/Navbar'), {
  ssr: false,
  loading: () => <Skeleton className=' min-md:h-[1000px] max-md:hidden my-6 w-full' />
})


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {


  const [path, setPath] = useState<boolean>();
  const [pathPage, setPathPage] = useState<string>('');

  const isShow = (paramsId: string) => {
    let flag: boolean = false;
    for (let i = 0; i < pathtoPage.length; i++) {
      if (paramsId === pathtoPage[i]) {
        flag = true;
        break;
      }
    }
    return flag;
  }

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setPath(isShow(window?.location?.href?.split(`${process.env.NEXT_PUBLIC_DOMAIN}`)[1]));
    }
    if (typeof window !== 'undefined') {
      setPathPage(window?.location?.href?.split(`${process.env.NEXT_PUBLIC_DOMAIN}`)[1]);
    }
  }, []);

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="overflow-hidden">
          {path || show(pathPage) ? <DyamicHeader /> : pageTeacher(pathPage) ? <DyamicHeaderTeacher /> : pageRemember(pathPage) ? <DyamicHeaderRemember /> : pageStudent(pathPage) ? <DyamicHeaderStudent /> : pageLibary(pathPage) ? <DyamicHeaderLibary /> : <></>}
          <main className={path ? "min-md:w-[1200px] max-md:w-[90%] m-auto" : pageStudent(pathPage) ? "my-4 border-1 rounded-md w-[80%] m-auto flex flex-col overflow-hidden" : "w-[85%] m-auto overflow-hidden"}>
            {path ? <DyamicSlide /> : pageRemember(pathPage) ? <DyamicSlide /> : pageStudent(pathPage) ? <DyamicHeaderStudentSub /> : <></>}
            <div className={path ? 'flex' : pageTeacher(pathPage) ? "" : pageRemember(pathPage) ? "" : pageStudent(pathPage) ? "flex " : pageLibary(pathPage) ? 'flex gap-[50px]' : ""}>
              {/* <div className={path || pageStudent(pathPage) || pageLibary(pathPage) ? "w-[20%]" : ""}> */}
                {path ? <DyamicNavbar /> : pageStudent(pathPage) ? <DyamicNavbarStudentSub /> : pageLibary(pathPage) ? <DyamicNavLib data={{ db: [{ name: 'Khoa' }, { name: 'Toan' }] }} /> : <></>}
              {/* </div> */}
              <div className={path ? "min-md:w-[80%] max-md:w-full" : pageTeacher(pathPage) ? "" : pageStudent(pathPage) ? "w-[80%]" : pageLibary(pathPage) ? "mt-[100px] w-full" : ""}>
                {pageLibary(pathPage) && <DyamicLibaryTitle name={pathTagofPage(pathPage) ?? 'Thư viện'} />}
                {children}
              </div>
            </div>
          </main>
          {path || show(pathPage) ? <DyamicFooter color="" /> : pageRemember(pathPage) ? <DyamicFooter color={'#132d65'} /> : pageStudent(pathPage) ? <FooterStudent /> : <></>}
        </div>
      </body>

    </html>
  );
}
