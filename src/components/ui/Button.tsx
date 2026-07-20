import type { ButtonHTMLAttributes } from "react";


interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
}


function Button({
    children,
    ...props
}: Props) {


    return (

        <button
            {...props}
            className="
            relative
            overflow-hidden
            w-full
            h-11
            rounded-[12px]

            bg-blue-600
            text-white

            text-[16px]
            font-medium
            tracking-[-0.16px]

            transition-all
            duration-200

            hover:bg-blue-700
            active:scale-[0.98]

            disabled:opacity-50
            "
        >

            {/* Top Glass Shine */}
            <span
                className="
                pointer-events-none
                absolute
                inset-x-0
                top-0
                h-1/2
                bg-gradient-to-b
                from-white/25
                to-transparent
                opacity-80
                "
            />


            {/* Button Text */}
            <span
                className="
                relative
                z-10
                "
            >
                {children}
            </span>


        </button>

    )
}


export default Button;