import axios from "axios";
import { useEffect, useState } from "react";
import Livro from "../../Modelo/Livro";
import { Link } from "react-router-dom";

function ListarLivros(){

    const [livros, setLivros] = useState<Livro[]>([]);

    useEffect(() => {
        listarLivro();
    }, [])

    async function listarLivro(){
        try{
            const resposta = await axios.get<Livro[]>("http://localhost:5210/api/livro/listar");
            setLivros(resposta.data);
        } catch (error){
            console.log(error);
        }
    }

    async function deletarLivro(id: number){
        try{
            const resposta = await axios.delete(`http://localhost:5210/api/livro/deletar/${id}`);
            listarLivro();
        } catch (error){
            console.log(error);
        }
    }

    return(
        <div>
            <h1>Listar Livros</h1>
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Nome</th>
                        <th>Autor</th>
                        <th>Criado Em</th>
                        <th>Deletar</th>
                        <th>Alterar</th>
                    </tr>
                </thead>
                <tbody>
                    {livros.map((livro) =>(
                        <tr key={livro.id}>
                            <td>{livro.id}</td>
                            <td>{livro.nome}</td>
                            <td>{livro.autor}</td>
                            <td>{livro.criadoEm}</td>
                            <td>
                                <button onClick={() => deletarLivro(livro.id!)}>
                                    Deletar
                                </button>
                            </td>
                            <td>
                                <button>
                                    <Link to={`/livro/alterar/${livro.id}`}>Alterar</Link>
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        
    );
}

export default ListarLivros;