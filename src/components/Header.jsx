import {Link} from "react-router-dom";
function Header() {
    return (
        <header className="bg-gray-100 p-4 shadow-md">
            <nav className="flex justify-between max-w-5xl mx-auto">
                <h1 className="font-bold">Beatrice's Portfolio</h1>
                <div className="flex gap-4">
                    <Link to="/">Home</Link>
                    <Link to="/projects">Projects</Link>

                </div>

            </nav>
        </header>
    );
}

export default Header;