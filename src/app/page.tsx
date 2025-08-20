'use client';
import AOS from "aos";
import "aos/dist/aos.css";
import Link from "next/link";
import { useEffect, useState } from "react";
import Image from 'next/image';
import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"

export default function Home() {

  const router = useRouter();
  const [model, setModel] = useState(false);

  useEffect(() => {
    AOS.init();
  }, [])

  const handdleModel = () => {
    setModel(!model);
  }


  return (
    <div className='mx-2'>
      <div className='p-5 text-[#fdb813] w-full border-b-1 border-[#ccc]'>
        Trang chủ
      </div>
      <div className={model ? 'my-3 duration-700' : 'min-md:h-[170px] max-md:h-[300px] my-3 overflow-hidden'}>
        <div className='p-5 bg-[#8ac007] text-white'>
          <p className='font-bold text-[18px]'>TRUNG TÂM ANH NGỮ WINDSOR ĐƯỢC THÀNH LẬP DỰA TRÊN CƠ SỞ NGÔN NGỮ THUỘC VỀ TẤT CẢ MỌI NGƯỜI</p>
          <p className='text-[16px] mt-3' >
            WINDSOR là trung tâm tiếng anh được thành lập để hướng đến mục têu phát triển tiếng anh,đào sâu tư duy học hỏi của các học viên nhằm đáp ứng các nhu cầu lợi ích về học tập của con em khi học tập tại môi trường này.
          </p>
        </div>
        <div className='p-4'>
          <p className='text-justify'>
            Với đội ngũ giảng viên được công nhận và chứng nhận đầy đủ, WINDSOR chuẩn bị cho học viên gặt hái thành công ở những thành tựu danh tiếng nhất hoặc có thể bước vào thế giới kinh doanh với những kiến thức và kỹ năng giao tiếp hoàn hảo. Ở WINDSOR chúng tôi tin tưởng vào công nghệ tích hợp trong giáo dục.
            Chương trình giảng dạy của chúng tôi không chỉ sử dụng các phương pháp đào tạo hiện đại trên sự cho phép của Sở Giáo dục TP Đà Nẵng và giáo trình theo chuẩn quốc tế như Cambridge mà còn sử dụng công nghệ internet và giao tiếp toàn cầu để nâng cao trải nghiệm học tập cho học viên. Trung tâm dữ liệu của chúng tôi có tất cả mọi thứ mà học viên cần để tham gia, hiểu rõ và giao tiếp hiệu quả với người nói tiếng Anh bản xứ ở mọi khía cạnh trong đời sống từ giao tiếp xã hội đến giao tiếp kinh doanh.
          </p>
          <p className='text-[#fdb813] text-[20px] font-semibold my-2'>Nhiệm vụ của WINDSOR</p>
          <p>
            WINDSOR cam kết đem lại nền giáo dục ngôn ngữ Anh vượt trội để trang bị tốt cho các học viên của chúng tôi khi tiếp cận môi trường hội nhập quốc tế.
          </p>
        </div>
      </div>
      <div className="w-full text-end">
        <span onClick={handdleModel} className="text-[15px] text-blue-500 hover:cursor-pointer font-semibold">{model ? `[thu gọn]` : `[xem thêm]`}</span>
      </div>
      <div className='my-7 grid min-md:grid-cols-3 max-md:grid-cols-1 min-md:gap-3 max-md:gap-2'>
        <div className='relative min-md:w-[300px] overflow-hidden max-md:w-full h-[200px] bg-[#ccc]'>
          <div data-aos="fade-up" className='absolute transition-all duration-700 hover:top-0 top-[150px] ease-in-out h-[200px] min-md:w-[300px] max-md:w-full bg-[#3a3939]'>
            <p className='text-[20px] text-center text-white border-t-1 border-b-1 p-1 font-bold '>Tiếng Anh cho người lớn</p>
            <p className='text-center p-2 text-white'>Anh văn giao tiếp từ cơ bản đến nâng cao và Luyện thi IELTS 6.5+ với giáo viên nước ngoài</p>
            <p className='text-center'><Button onClick={() => router.push('/englishold')} className='bg-[#fff] hover:cursor-pointer hover:bg-[#fff] text-black'>
              + Thông tin
            </Button></p>
          </div>
        </div>
        <div className='relative min-md:w-[300px] overflow-hidden max-md:w-full h-[200px] bg-[#ccc]'>
          <div data-aos="fade-up" className='absolute transition-all duration-700 hover:top-0 top-[150px] ease-in-out h-[200px] min-md:w-[300px] max-md:w-full bg-[#3a3939]'>
            <p className='text-[20px] text-center text-white border-t-1 border-b-1 p-1 font-bold '>Tiếng Anh cho trẻ em</p>
            <p className='text-center p-2 text-white'>Lớp tiếng Anh cuối tuần dành cho trẻ em từ 5 đến 15 tuổi, học với giáo viên nước ngoài</p>
            <p className='text-center'><Button onClick={() => router.push('/englishchild')} className='bg-[#fff] hover:cursor-pointer hover:bg-[#fff] text-black'>
              + Thông tin
            </Button></p>
          </div>
        </div>
        <div className='relative min-md:w-[300px] overflow-hidden max-md:w-full h-[200px] bg-[#ccc]'>
          <div data-aos="fade-up" className='absolute transition-all duration-700 hover:top-0 top-[150px] ease-in-out h-[200px] min-md:w-[300px] max-md:w-full bg-[#3a3939]'>
            <p className='text-[20px] text-center text-white border-t-1 border-b-1 p-1 font-bold '>Tài liệu học tập</p>
            <p className='text-center p-2 text-white'>Tài liệu tham khảo học tập Anh văn ở nhà được biên tập đúng theo cấu trúc đào tạo tại ILI</p>
            <p className='text-center'><Button onClick={() => router.push('/libaryhomework')} className='bg-[#fff] hover:cursor-pointer hover:bg-[#fff] text-black'>
              + Thông tin
            </Button></p>
          </div>
        </div>

      </div>
      <div className='my-7'>
        <div className='text-[16px] text-center text-[#454444]'>
          Bài viết của trung tâm
        </div>
        <div className='grid grid-cols-3 max-md:grid-cols-1 my-2 min-md:gap-3 max-md:gap-2'>

          <div className='flex flex-col gap-1'>
            <Link href="/tin-tuc/1">
              <div className='relative min-md:w-[300px] max-md:w-full  h-[200px] overflow-hidden bg-[#ccc]'>
                <Image src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1748751505/center/qq59z6arum8hnuncs4eq.jpg'} className='object-cover w-full h-full' width={500} height={200} alt='logo' />
                <div className="bg-[#fdb813] text-white absolute top-[20px] left-0 p-1">
                  <div className="flex gap-2 items-center justify-center"><span className="">Tháng</span><span className="">05</span></div>
                  <div className="h-[1px] rounded-md bg-[#fff]"></div>
                  <div className="text-center text-[18px]">11</div>
                </div>

              </div>
              <div className='my-2 text-[16px] uppercase text-justify'>
                Đăng ký lớp học tháng 7 năm 2025 ngay
              </div>
              <div className="text-[16px] text-[#423f3f] my-2">
                Bài kiểm tra miễn phí tháng 7
              </div>
              <div className="hover:underline">Đọc tiếp</div>
            </Link>
          </div>
          <div className='flex flex-col gap-1'>
            <Link href="/tin-tuc/2">
              <div className='relative min-md:w-[300px] max-md:w-full  h-[200px] overflow-hidden bg-[#ccc]'>
                <Image src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1748751505/center/qq59z6arum8hnuncs4eq.jpg'} className='object-cover w-full h-full' width={500} height={200} alt='logo' />
                <div className="bg-[#fdb813] text-white absolute top-[20px] left-0 p-1">
                  <div className="flex gap-2 items-center justify-center"><span className="">Tháng</span><span className="">05</span></div>
                  <div className="h-[1px] rounded-md bg-[#fff]"></div>
                  <div className="text-center text-[18px]">11</div>
                </div>

              </div>
              <div className='my-2 text-[16px] uppercase text-justify'>
                Đăng ký lớp học tháng 7 năm 2025 ngay
              </div>
              <div className="text-[16px] text-[#423f3f] my-2">
                Bài kiểm tra miễn phí tháng 7
              </div>
              <div className="hover:underline">Đọc tiếp</div>
            </Link>
          </div>
          <div className='flex flex-col gap-1'>
            <Link href="/tin-tuc/2">
              <div className='relative min-md:w-[300px] max-md:w-full  h-[200px] overflow-hidden bg-[#ccc]'>
                <Image src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1748751505/center/qq59z6arum8hnuncs4eq.jpg'} className='object-cover w-full h-full' width={500} height={200} alt='logo' />
                <div className="bg-[#fdb813] text-white absolute top-[20px] left-0 p-1">
                  <div className="flex gap-2 items-center justify-center"><span className="">Tháng</span><span className="">05</span></div>
                  <div className="h-[1px] rounded-md bg-[#fff]"></div>
                  <div className="text-center text-[18px]">11</div>
                </div>

              </div>
              <div className='my-2 text-[16px] uppercase text-justify'>
                Đăng ký lớp học tháng 7 năm 2025 ngay
              </div>
              <div className="text-[16px] text-[#423f3f] my-2">
                Bài kiểm tra miễn phí tháng 7
              </div>
              <div className="hover:underline">Đọc tiếp</div>
            </Link>
          </div>
        </div>
      </div>
      <div className="my-3 w-full max-md:w-full">
        <div className="text-center min-md:text-[18px] max-md:text-[16px] my-3">
          Bạn muốn trở thành học viên của chúng tôi ?
        </div>
        <div className="min-md:w-[400px] max-md:text-justify m-auto my-2 min-md:text-[16px] max-md:text-[14px] text-center">
          Bạn có muốn tham gia thành viên của ngôi nhà trung tâm anh ngữ Windsor không ? Đăng ký tham gia bạn sẽ test ngay một bài kiểm tra đánh giá được trình độ của bạn hãy đăng ký tham gia ngay
        </div>
        <div className="text-center text-[#fdb813] ">
          <Button className="p-3 rounded-md bg-[#fff] border-1 border-[#fdb813] text-[#fdb813] hover:bg-[#fdb813] hover:text-[#fff] cursor-pointer" onClick={() => router.push('/student')}>
            Đăng ký ngay
          </Button>
        </div>
      </div>
    </div>

  );
}
