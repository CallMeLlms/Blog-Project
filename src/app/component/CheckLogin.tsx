
import { useRouter } from "next/navigation"

type loginModalType = {
    isOpen: boolean
    onClose: () => void
} 

// Change interface
export default function CheckLoginModal ({isOpen, onClose} : loginModalType) {
    const router = useRouter();

    if (!isOpen) {
        return null
    }

    return (
        <>
        {/* Test */}
            <div className="fixed inset-0 bg-[rgba(148,148,148,0.34)] bg-opacity-50 z-50 flex justify-center items-center">
                <div className="bg-white w-[100px] h-[100px]">
                    <p>Lorem ipsum dolor sit amet.</p>
                    <button 
                    onClick={() => {
                        router.push('/login/signin')
                    }}
                    >
                        goto signIn
                    </button>
                </div>
            </div>
        </>
    )
}