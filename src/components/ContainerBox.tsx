

interface BoxProps {
    title: string;
    description?: string;
}

export default function ContainerBox({title, description}: BoxProps) {

    return (
        <div className=" bg-slate-400 border-2 border-solid border-gray-800 w-32 h-32 flex flex-col justify-center">
            <h2 className="text-white">{title}</h2>
            <p className="text-white">{description}</p>
        </div>
    )

}