import { useState } from "react";
import "./table.scss";

interface Data {
  id: number;
  dataCadastro: string;
  valor: number;
  telefone: string;
  permiteEdicao: boolean;
}

const mockData: Data[] = [
    {
      id: 1,
      dataCadastro: "2020-12-01",
      valor: 34.5,
      telefone: "27998874625",
      permiteEdicao: false
    },
    {
      id: 2,
      dataCadastro: "2020-12-04",
      valor: 31.56,
      telefone: "27998534625",
      permiteEdicao: true
    },
    {
      id: 3,
      dataCadastro: "2021-01-23",
      valor: 124.1,
      telefone: "32998544641",
      permiteEdicao: true
    },
    {
      id: 4,
      dataCadastro: "2021-04-18",
      valor: 242.99,
      telefone: "2733199546",
      permiteEdicao: true
    }
  ];

export function TableComponent() {
  const [data, setData] = useState<Data[]>(mockData);
  const [edit, setEdit] = useState<number | null>(null);
  const [form, setForm] = useState<{ valor: number | string; telefone: string }>({
    valor: "",
    telefone: ""
  });

  const formatDate = (data: string) => {
    const d = new Date(data);
    return d.toLocaleDateString("pt-BR");
  };

  const formatValue = (valor: number) =>
    valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const formatPhone = (tel: string) =>
    `(${tel.slice(0, 2)}) ${tel.slice(2, 7)}-${tel.slice(7)}`;

  const openEdit = (item: Data) => {
    setEdit(item.id);
    setForm({ valor: item.valor, telefone: item.telefone });
  };

  const saveEdit = () => {
    setData((prev) =>
      prev.map((item) =>
        item.id === edit
          ? { ...item, valor: Number(form.valor), telefone: form.telefone }
          : item
      )
    );
    setEdit(null);
  };

  return (
    <div className="container">
      <h2>Lista de Informações</h2>
      <table className="tabela">
        <thead>
          <tr>
            <th>Data de Cadastro</th>
            <th>Valor</th>
            <th>Telefone</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{formatDate(item.dataCadastro)}</td>
              <td>{formatValue(item.valor)}</td>
              <td>{formatPhone(item.telefone)}</td>
              <td>
                {item.permiteEdicao && (
                  <button
                    className="btn-editar"
                    onClick={() => openEdit(item)}
                  >
                    ✏️
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {edit && (
        <div className="modal">
          <div className="modal-content">
            <h3>Editar Informações</h3>
            <label>Valor:</label>
            <input
              type="number"
              value={form.valor}
              onChange={(e) => setForm({ ...form, valor: e.target.value })}
            />
            <label>Telefone:</label>
            <input
              type="text"
              value={form.telefone}
              onChange={(e) => setForm({ ...form, telefone: e.target.value })}
            />
            <div className="botoes">
              <button className="btn-salvar" onClick={saveEdit}>
                Salvar
              </button>
              <button className="btn-cancelar" onClick={() => setEdit(null)}>
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
