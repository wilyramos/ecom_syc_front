"use client";

import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import ProductCard from "@/components/home/product/ProductCard";
import type { ProductResponse } from "@/src/schemas";
import SectionHeader from "@/components/store/SectionHeader";

interface Props {
    products: ProductResponse[];
}

const responsive = {
    desktop: { breakpoint: { max: 3000, min: 1280 }, items: 4 },
    laptop: { breakpoint: { max: 1280, min: 1024 }, items: 4 },
    tablet: { breakpoint: { max: 1024, min: 640 }, items: 3 },
    mobile: { breakpoint: { max: 640, min: 0 }, items: 2 },
};

export default function ClientCarouselProductosNuevos({ products }: Props) {
    return (
        <>
            <SectionHeader title="Nuevos productos" actionHref="/novedades" />

            <Carousel
                responsive={responsive}
                infinite
                autoPlay
                autoPlaySpeed={5000}
                arrows={false}
                itemClass="px-1.5 md:px-3"
                containerClass="pb-4 -mx-1.5 md:-mx-3"
                partialVisible
                draggable
                swipeable
            >
                {products.map((product) => (
                    <div key={product._id} className="h-full">
                        <ProductCard product={product} />
                    </div>
                ))}
            </Carousel>
        </>
    );
}
