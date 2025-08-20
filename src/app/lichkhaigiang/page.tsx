'use client';

import Tag from "@/helpers/Tag";


export default function Lichkhaigiang() {
    return <div className="w-[80%] m-auto">
        <Tag type="1" />
        <div className="my-4 text-[18px]">
            Lịch khai giảng sẽ được cập nhập thường xuyên, 1 tuần / 5 ngày / 3 lớp / 5-10 học viên
        </div>
        <div className="font-semibold text-blue-400">
            Lớp Rainbow lịch học thứ 2,thứ 4
        </div>
        <div className="my-2">
            <table className="w-full">
                <thead>
                    <tr>
                        <th className="border border-black p-2">Thứ</th>
                        <th className="border border-black p-2">Lớp</th>
                        <th className="border border-black p-2">Giờ học</th>
                        <th className="border border-black p-2">Số lượng học viên</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="border border-black p-2">Thứ 2</td>
                        <td className="border border-black p-2">Rainbow 1</td>
                        <td className="border border-black p-2">18:00 - 19:30</td>
                        <td className="border border-black p-2">10</td>
                    </tr>
                    <tr>
                        <td className="border border-black p-2">Thứ 4</td>
                        <td className="border border-black p-2">Rainbow 1</td>
                        <td className="border border-black p-2">18:00 - 19:30</td>
                        <td className="border border-black p-2">10</td>
                    </tr>
                </tbody>
            </table>
        </div>
        <div className="font-semibold text-blue-400">
            Lớp Rainbow lịch học thứ 2,thứ 4
        </div>
        <div className="my-2">
            <table className="w-full">
                <thead>
                    <tr>
                        <th className="border border-black p-2">Thứ</th>
                        <th className="border border-black p-2">Lớp</th>
                        <th className="border border-black p-2">Giờ học</th>
                        <th className="border border-black p-2">Số lượng học viên</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="border border-black p-2">Thứ 2</td>
                        <td className="border border-black p-2">Rainbow 1</td>
                        <td className="border border-black p-2">18:00 - 19:30</td>
                        <td className="border border-black p-2">10</td>
                    </tr>
                    <tr>
                        <td className="border border-black p-2">Thứ 4</td>
                        <td className="border border-black p-2">Rainbow 1</td>
                        <td className="border border-black p-2">18:00 - 19:30</td>
                        <td className="border border-black p-2">10</td>
                    </tr>
                </tbody>
            </table>
        </div>

    </div>
};