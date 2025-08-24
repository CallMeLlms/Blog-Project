

// CREATE BLOGS MANY COMPONENTS????
export default function Blogs() {
    const [blogTitle, setBlogTitle] = useState("");
    const [blogContent, setBlogContent] = useState("");
    const [aiBlogInstructions, setAiBlogInstructions] = useState("");
    
    const [displayModal, setDisplayModal] = useState(false);

    const [generateRespond, setGenerateRespond] = useState<string | null>(null);


    const handlePrompt = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const response = await fetch('/api/ai', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    prompt: {
                        title: blogTitle,
                        content: blogContent,
                        blogInstructions: aiBlogInstructions
                    }
                })
            });

            const data = await response.json();

            if (response.ok) {
                console.log("Ai respond ", data.output);
                setGenerateRespond(data.output);
                setDisplayModal(true); // Show modal when response is ready
            } else {
                console.error("error", data.error);
            }
        } catch (err) {
            console.error("Network error", err)
        }

    }


    return (
        <>
            <section className="Blogs bg-stone-200 h-screen w-screen">
                <p>Blogs Section</p>

                {/* Input section lmao */}

            </section>
        </>
    )
}