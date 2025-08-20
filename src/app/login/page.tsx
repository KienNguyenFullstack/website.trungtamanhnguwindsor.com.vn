'use client';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Tag from "@/helpers/Tag";


export default function Login() {


  return (
    <div className="overflow-hidden w-[90%] m-auto">
      <Tag type="1" />
      <div className="text-[20px] mt-5">
        Đây là trang đăng nhập của phụ huynh và học viên Windsor. Nếu bạn đã có tài khoản vui lòng đăng nhập, bạn phải là thành viên của website này thì mới có thể đăng nhập vào hệ thống tiếng anh.
      </div>
      <div className="p-5">
        <div className="text-[24px] font-semibold">
          Nếu bạn là thành viên của Windsor, vui lòng đăng nhập vào hệ thống:
        </div>
        <div className="flex flex-col gap-1 my-2">
          <div className="flex gap-1 my-2">
            <div className="flex-[0.2]">Tên đăng nhập</div>
            <Input placeholder="Nhập vào tên đăng nhập của bạn ..." className="flex-1" />
          </div>
          <div className="flex gap-1 my-2">
            <div className="flex-[0.2]">Mật khẩu</div>
            <Input placeholder="Nhập mật khẩu ..." className="flex-1" />
          </div>
          <Button className="bg-[#337ab7] hover:cursor-pointer">
            Đăng nhập
          </Button>
        </div>
      </div>
    </div>
  );
}
