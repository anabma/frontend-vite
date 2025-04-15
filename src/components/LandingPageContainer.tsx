import ContainerBox from "./ContainerBox"

export default function LandingPageContainer() {


    return (
        <div className="grid grid-cols-3 grid-rows-2 gap-3 mb-16">
            <ContainerBox
                title = {"Det här är vi"}
                description = {"lorem"}/>
            <ContainerBox
                title = {"Mål"}
                description = {"lorem"}/>
            <ContainerBox
                title = {"Varför"}
                description = {"lorem"}/>
            <ContainerBox
                title = {"Motivera"}
                description = {"lorem"}/>
            <ContainerBox
                title = {"Priser"}
                description = {"lorem"}/>
            <ContainerBox
                title = {"Hur"}
                description = {"lorem"}/>
        </div>
    )
}