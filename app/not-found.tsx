
import Image from "next/image";
export default function NotFound() {
    return (

        <div className="relative w-full h-screen">
            <Image
                src="/media/404/404.webp"
                alt="404"
                fill
                className="object-cover"
            />
        </div>

    );
}