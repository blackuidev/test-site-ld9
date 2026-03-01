import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import 'react-toastify/dist/ReactToastify.css';
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";


const queryClient = new QueryClient();

const App = () => (
    <div className="font-primarylw bg-black">
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <Navbar />
                <main>
                    <Routes>
                        <Route path="/" element={<Index />} />
                    </Routes>
                </main>
                <Footer />
            </BrowserRouter>
        </QueryClientProvider>
    </div >
);

export default App;
