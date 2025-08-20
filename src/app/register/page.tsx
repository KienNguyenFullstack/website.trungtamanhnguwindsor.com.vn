'use client';
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Tag from "@/helpers/Tag";


const FormBody = z.object({
    username: z.string().min(5, { message: "Vui lòng nhập ít nhất 5 ký tự" }),
    supername: z.string().min(5, { message: "Vui lòng nhập đầy đủ họ và tên" }),
    password: z.string().min(5, { message: "Vui lòng nhập mật khẩu ít nhất 5 kí tự trở lên" }),
    address: z.string().min(1, { message: "Vui lòng nhập đầy đủ địa chỉ của bạn" }),
    phone: z.string().min(10, { message: "Vui lòng nhập đầy đủ số điện thoại" }),
    youare: z.string(),
    level: z.string(),
    email: z.string().email({ message: "Vui lòng nhập đúng định dạng @gmaiul.com" }),
    learndiff: z.string(),
    future: z.string(),
}).strict()


export default function Register() {



    const form = useForm<z.infer<typeof FormBody>>({
        resolver: zodResolver(FormBody),
        defaultValues: {
            username: "",
            address: "",
            email: "",
            password: "",
            phone: "",
            supername: "",
            level: "",
            youare: "",
            learndiff: "",
            future: "",
        },
    })



    // 2. Define a submit handler.
    function onSubmit(values: z.infer<typeof FormBody>) {
        console.log(values)
    }



    return <div className="p-5 flex flex-col">
        <Tag type="1" />
        <div className="text-[25px] p-3 font-semibold">
            Để đăng ký mới tài khoản của website, vui lòng điền đẩy đủ các thông tin form bên dưới:
        </div>
        <div className="text-red-500">
            A. Thông tin tài khoản
        </div>
        <div className="flex flex-col my-4">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="">
                    <FormField
                        control={form.control}
                        name="username"
                        render={({ field }) => (
                            <FormItem>
                                <div className="flex">
                                    <FormLabel className="flex-[0.5]">Tên tài khoản</FormLabel>
                                    <FormControl>
                                        <Input className="w-full flex-2 my-3" placeholder="Nhập tên tài khoản của bạn vào ..." {...field} />
                                    </FormControl>
                                </div>
                                <FormMessage className="mt-[-15px] ml-[20%] mb-3" />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="supername"
                        render={({ field }) => (
                            <FormItem>
                                <div className="flex">
                                    <FormLabel className="flex-[0.5]">Họ và tên</FormLabel>
                                    <FormControl>
                                        <Input className="flex-2 w-full my-3" placeholder="Nhập họ và tên ..." {...field} />
                                    </FormControl>
                                </div>
                                <FormMessage className="mt-[-15px] ml-[20%] mb-3" />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <div className="flex">
                                    <FormLabel className="flex-[0.5]">Email</FormLabel>
                                    <FormControl>
                                        <Input className="flex-2 w-full my-3" placeholder="Nhập email của bạn ..." {...field} />
                                    </FormControl>
                                </div>

                                <FormMessage className="mt-[-15px] ml-[20%] mb-3" />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                            <FormItem>
                                <div className="flex">
                                    <FormLabel className="flex-[0.5]">Mật khẩu</FormLabel>
                                    <FormControl>
                                        <Input className="flex-2 w-full my-3" placeholder="Nhập mật khẩu vào đây ..." {...field} />
                                    </FormControl>
                                </div>
                                <FormMessage className="mt-[-15px] ml-[20%] mb-3" />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                            <FormItem>
                                <div className="flex">
                                    <FormLabel className="flex-[0.5]">Địa chỉ</FormLabel>
                                    <FormControl>
                                        <Input className="flex-2 w-full my-3" placeholder="Địa chỉ của bạn ..." {...field} />
                                    </FormControl>
                                </div>

                                <FormMessage className="mt-[-15px] ml-[20%] mb-3" />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                            <FormItem>
                                <div className="flex">
                                    <FormLabel className="flex-[0.5]">Số điện thoại</FormLabel>
                                    <FormControl>
                                        <Input className="flex-2 w-full my-3" placeholder="Nhập số điện thoại ..." {...field} />
                                    </FormControl>
                                </div>
                                <FormMessage className="mt-[-15px] ml-[20%] mb-3" />
                            </FormItem>
                        )}
                    />
                    <div className="text-red-500">
                        B. Thông tin khác
                    </div>
                    <FormField
                        control={form.control}
                        name="youare"
                        render={({ field }) => (
                            <FormItem>
                                <div className="flex">
                                    <FormLabel className="flex-[0.5]">Bạn là</FormLabel>
                                    <div className="flex-2 w-full my-3">
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl className="w-full">
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Vui lòng chọn vị trí của bạn" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="hocvien">Học viên</SelectItem>
                                                <SelectItem value="nguoidilam">Người đi làm</SelectItem>
                                                <SelectItem value="phuhuynh">Phụ huynh</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                {/* <FormMessage className="mt-[-15px] ml-[20%] mb-3" /> */}
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="level"
                        render={({ field }) => (
                            <FormItem>
                                <div className="flex">
                                    <FormLabel className="flex-[0.8]">Trình độ tiếng anh của bạn</FormLabel>
                                    <div className="flex-2 w-full">
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl className="w-full my-3">
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Vui lòng chọn cấp độ của bạn" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="batdau">Bắt đầu từ đầu</SelectItem>
                                                <SelectItem value="noiduocchut">Nói được 1 chút</SelectItem>
                                                <SelectItem value="cochungchi">Có chứng chỉ tiếng anh</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                {/* <FormMessage className="mt-[-15px] ml-[20%] mb-3" /> */}
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="future"
                        render={({ field }) => (
                            <FormItem>
                                <div className="flex">
                                    <FormLabel className="flex-[0.8]">Bạn muốn gì trong tương lai</FormLabel>
                                    <div className="flex-2 w-full">
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl className="w-full my-3">
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Vui lòng chọn ý kiến của bạn" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="1">Nói tiếng anh như gió</SelectItem>
                                                <SelectItem value="2">Lấy chứng chỉ TOIEC</SelectItem>
                                                <SelectItem value="3">Có nền kiến thức tiếng Anh cơ bản</SelectItem>
                                                <SelectItem value="4">Học để đi du lịch</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                {/* <FormMessage className="mt-[-15px] ml-[20%] mb-3" /> */}
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="learndiff"
                        render={({ field }) => (
                            <FormItem>
                                <div className="flex">
                                    <FormLabel className="flex-[0.8]">Bạn đã học tiếng Anh ở đâu chưa</FormLabel>
                                    <div className="flex-2 w-full">
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl className="w-full my-3">
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Vui lòng chọn ý kiến của bạn" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <div
                                                ><SelectItem value="1">Chưa</SelectItem></div>
                                                <SelectItem value="2">
                                                    Rồi và đã học ở trung tâm
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </FormItem>
                        )}
                    />



                    <Button className="w-full bg-[#337ab7] text-center" type="submit">Đăng ký</Button>
                </form>
            </Form>
        </div>
    </div>
}