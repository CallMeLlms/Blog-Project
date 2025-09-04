
type dataLoader = {
    loading: boolean;
}

export default function Loader({ loading }: dataLoader) {

    if(!loading){
        return null
    }
    
    return (
        <>
            <div className="fixed inset-0 flex items-center justify-center bg-black/30 z-50">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-white"></div>
            </div>
        </>
    )
}