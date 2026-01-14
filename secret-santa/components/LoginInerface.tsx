

export default function LoginInterface() {
    return (     
        <div className="w-full flex flex-col max-w-xl text-xl px-4 py-4 border-2 border-gray-700 rounded-md bg-gray-800">
            <div>
                <label className="block mb-2">Username:</label>
                <input type="text" className="w-full px-3 py-2 mb-4 rounded-md bg-gray-700 border border-gray-600 focus:outline-none focus:border-gray-500"/>
            </div>
            <div>
                <label className="block mb-2">Email:</label>
                <input type="email" className="w-full px-3 py-2 mb-4 rounded-md bg-gray-700 border border-gray-600 focus:outline-none focus:border-gray-500"/>
            </div>
            <button className="text-xl px-4 py-1 border-2 border-gray-700 rounded-md bg-gray-800 hover:border-gray-600">Sign in</button>
        </div>
    );
}