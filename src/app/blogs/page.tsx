import NavBar from "../navbar/page"

// CREATE BLOGS MANY COMPONENTS????
export default function Blogs() {
    return (
        <section className="relative">

        <div className="absolute z-3 w-screen">
            <NavBar/>
        </div>
        
        <div className="bg-stone-200 min-h-screen w-full flex justify-center items-center">
            <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-2xl">
                <h1 className="text-3xl font-bold text-center mb-6 text-stone-800">Create a New Blog</h1>
                <form className="space-y-6">
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-stone-700 mb-2">
                            Blog Title
                        </label>
                        <input 
                            type="text" 
                            id="title" 
                            name="title" 
                            placeholder="Enter your blog title" 
                            className="w-full px-4 py-2 border border-stone-300 rounded-md focus:outline-none focus:ring-2 focus:ring-stone-500 transition-all duration-300"
                        />
                    </div>

                    <div>
                        <label htmlFor="content" className="block text-sm font-medium text-stone-700 mb-2">
                            Blog Content
                        </label>
                        <textarea 
                            id="content" 
                            name="content" 
                            rows={6} 
                            placeholder="Write your blog post here..." 
                            className="w-full px-4 py-2 border border-stone-300 rounded-md focus:outline-none focus:ring-2 focus:ring-stone-500 transition-all duration-300 resize-y"
                        ></textarea>
                    </div>
                    
                    <div className="flex justify-end">
                        <button 
                            type="submit" 
                            className="bg-stone-800 text-white px-6 py-2 rounded-md hover:bg-stone-700 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:ring-offset-2 transition-all duration-300"
                        >
                            Create Blog
                        </button>
                    </div>
                </form>
            </div>
        </div>
        </section>
    )
}