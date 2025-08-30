
import { useRouter } from "next/navigation"

type loginModalType = {
    isOpen: boolean
    onClose: () => void
}

// Change interface
export default function CheckLoginModal({ isOpen, onClose }: loginModalType) {
    const router = useRouter();

    if (!isOpen) {
        return null
    }

    const handleClickOutside = () => {
        onClose()
    }

    return (
        <>
            {/* Test */}

            <div className="fixed inset-0 bg-[rgba(87,87,87,0.12)] bg-opacity-50 z-50 flex justify-center items-center
            bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-0
            "
            onClick={() => handleClickOutside()}
            >

                <div className=" bg-[rgba(184,184,184,0.21)] w-[350px] h-[500px] rounded-xl p-4 border-2 border-white">
                    <div className="h-full flex flex-col justify-evenly">
                        <div className="h-[90%] overflow-hidden">
                            <p className="font-open text-[50px] font-semibold text-white">Sign in to generated a AI Blog</p>
                        </div>
                        <div className="flex justify-end w-full">
                            <button
                                className="p-2 font-open bg-[rgba(39,39,39,0.08)] rounded-md cursor-pointer pr-6 pl-6 text-white border-white border-2
                                hover:pr-7 hover:pl-8 duration-300
                                "
                                onClick={() => {
                                    router.push('/login/signin')
                                }}
                            >
                                Sign In
                            </button>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}