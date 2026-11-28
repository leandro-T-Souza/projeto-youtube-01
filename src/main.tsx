import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Filter from "./components/Filter";
import Card from "./components/Card";
import Info from "./components/info";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div className="flex flex-col h-screen bg-[#f4fbff]">
      <Header />
      <main className="flex-1 max-w-[1200px] w-full m-auto">
        <Filter
          title="Busque o conteúdo que deseja assitir hoje"
          placeholder="Busque seu curso"
        />
        <div className="bg-white rounded-md py-2 mt-4">
          <p className="text-[#00a2f7] font-bold text-center">
            Os cursos mais buscados
          </p>
          <div className="grid grid-cols-5 gap-2 mt-3">
            <Card title="Fundamentos do React.js" img="./react.png" />
            <Card title="Fundamentos do Node.js" img="./node.png" />
            <Card title="Fundamentos do Next.js" img="Next.png" />
            <Card title="Fundamentos do TailwindCSS" img="./TailwindCSS.png" />
            <Card title="Fundamentos do Vue.js" img="node.png" />
          </div>
        </div>
        <Info />
      </main>
      <Footer />
    </div>
  </StrictMode>,
);
