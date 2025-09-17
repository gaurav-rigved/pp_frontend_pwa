import LoginForm from "../components/login-form";

export default function Login() {
    return (
        <main
            className="h-screen w-full overflow-hidden"
            style={{
                background:
                    "linear-gradient(324.96deg, rgba(0, 122, 255, 0.15) 4.39%, rgba(0, 122, 255, 0) 69.01%)",
            }}
        >
            <div className="flex h-full items-center justify-center px-4">
                <LoginForm />
            </div>
        </main>
    );
}