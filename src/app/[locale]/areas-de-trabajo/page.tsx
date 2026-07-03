"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function AreasDeTrabajoPage() {
    const [offset, setOffset] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
          setOffset(window.scrollY * 0.5);
        };
            window.addEventListener('scroll', handleScroll, { passive: true });
            return () => window.removeEventListener('scroll', handleScroll);
        }, []);

    return (
            <>
                <section className="relative h-screen overflow-hidden">
                    <Image
                        src="/images/bienvenida.png"
                        alt="Áreas de Trabajo"
                        className="absolute inset-0 object-cover -z-10"
                        fill
                    />
                    <div className="absolute inset-0 bg-black/60 -z-10" />
                    <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-6">
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">Áreas de Trabajo</h1>
                        <p className="max-w-2xl text-lg md:text-xl text-gray-200">
                        Areas de trabajo del Centro Shalom. Aquí encontrarás información sobre los diferentes programas y servicios que ofrecemos para apoyar a nuestra comunidad.
                        </p>
                    </div>
                </section>
            </>
        );
        
}