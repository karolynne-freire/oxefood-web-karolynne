import { useEffect, useState } from "react";
import { IMaskInput } from "react-imask";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import BackButton from "../../../shared/components/BackButton";
import Breadcrumbs from "../../../shared/components/Breadcrumbs";
import Footer from "../../../shared/components/Footer";
import Menu from "../../../shared/components/Menu";
import SaveButton from "../../../shared/components/SaveButton";
import {
  atualizar,
  buscarPorId,
  cadastrar,
} from "../../../shared/services/crudService";
import { MAPPING_CONTROLLER_EMPRESA, saveImage } from "../service/empresaService";

export default function EmpresaForm() {
  const { idEmpresa } = useParams();
  const [imagem, setImagem] = useState(null);
  const [preview, setPreview] = useState(null);
  const [empresa, setEmpresa] = useState({
    id: null,
    site: "",
    cnpj: "",
    inscricaoEstadual: "",
    nomeEmpresarial: "",
    nomeFantasia: "",
    fone: "",
    foneAlternativo: "",
  });

  useEffect(() => {
    if (idEmpresa) {
      carregarEmpresa();
    }
  }, [idEmpresa]);

  async function carregarEmpresa() {
    try {
      const data = await buscarPorId(MAPPING_CONTROLLER_EMPRESA, idEmpresa);
      setEmpresa({
        id: data.id,
        site: data.site ?? "",
        cnpj: data.cnpj ?? "",
        inscricaoEstadual: data.inscricaoEstadual ?? "",
        nomeEmpresarial: data.nomeEmpresarial ?? "",
        nomeFantasia: data.nomeFantasia ?? "",
        fone: data.fone ?? "",
        foneAlternativo: data.foneAlternativo ?? "",
        imagem: data.imagem ?? "",

      });
    } catch (erro) {
      toast.error("Erro ao carregar empresa.");
    }
  }

  async function salvar() {
    try {
      if (idEmpresa) {
        await atualizar(MAPPING_CONTROLLER_EMPRESA, empresa);
        toast.success("Empresa alterada com sucesso!");
        if (imagem) {
    				atualizaImagem(idEmpresa);
}
      } else {
        await cadastrar(MAPPING_CONTROLLER_EMPRESA, empresa);
        toast.success("Empresa cadastrada com sucesso!");
        atualizaImagem(empresaCadastrado.id);
      }
    } catch (erro) {
      toast.error("Erro ao salvar empresa.");
    }
  }

  const handleImagemChange = (event) => {

    const file = event.target.files[0];
    setImagem(file);

    // Gera uma URL para visualização da imagem
    if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result);
        };
        reader.readAsDataURL(file);
    } else {
        setPreview(null);
    }
};
async function atualizaImagem(idEmpresa) {

    try {

let formData = new FormData();
formData.append('imagem', imagem);

await saveImage(idEmpresa, formData);
toast.success("Imagem cadastrada com sucesso!");

    } catch (erro) {

        console.log(erro)
        toast.error("Erro ao tentar salvar a imagem o produto.");
    }
}


  return (
    <div>
      <Menu />

      <Breadcrumbs
        items={[
          { label: "Empresa" },
          { label: idEmpresa ? "Alterar" : "Cadastrar" },
        ]}
      />

      <div style={{ marginTop: "40px", marginLeft: "10%", marginRight: "10%" }}>
        <div className="overflow-x-auto shadow-sm">
          <div
            className="flex items-center justify-between mb-6"
            style={{
              marginTop: "20px",
              marginLeft: "10px",
              marginRight: "10px",
            }}
          >
            <h1 className="text-3xl font-bold text-gray-800">
              {idEmpresa ? "Alterar Empresa" : "Nova Empresa"}
            </h1>
          </div>

          <div className="divider divider-info" />

          <div className="overflow-x-auto" style={{ padding: "30px" }}>
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="flex w-full">
                <div
                  className="card rounded-box grid grow p-8"
                  style={{ padding: "30px" }}
                >
                  <fieldset className="fieldset w-full">
                    <label
                      className="fieldset-legend"
                      htmlFor="nomeEmpresarial"
                    >
                      Nome Empresarial
                    </label>
                    <input
                      type="text"
                      id="nomeEmpresarial"
                      className="input input-bordered w-full"
                      value={empresa.nomeEmpresarial}
                      onChange={(e) =>
                        setEmpresa({
                          ...empresa,
                          nomeEmpresarial: e.target.value,
                        })
                      }
                    />
                  </fieldset>
                </div>
                <div
                  className="card rounded-box grid grow p-8"
                  style={{ padding: "30px" }}
                >
                  <fieldset className="fieldset w-full">
                    <label className="fieldset-legend" htmlFor="nomeFantasia">
                      Nome Fantasia
                    </label>
                    <input
                      type="text"
                      id="nomeFantasia"
                      className="input input-bordered w-full"
                      value={empresa.nomeFantasia}
                      onChange={(e) =>
                        setEmpresa({ ...empresa, nomeFantasia: e.target.value })
                      }
                    />
                  </fieldset>
                </div>
              </div>
              <div className="flex w-full">
                <div
                  className="card rounded-box grid grow p-8"
                  style={{ padding: "30px" }}
                >
                  <fieldset className="fieldset w-full">
                    <label className="fieldset-legend" htmlFor="cnpj">
                      CNPJ
                    </label>
                    <IMaskInput
                      mask="00.000.000/0000-00"
                      value={empresa.cnpj}
                      onAccept={(value) =>
                        setEmpresa({ ...empresa, cnpj: value })
                      }
                      className="input input-bordered w-full"
                      id="cnpj"
                    />
                  </fieldset>
                </div>
                <div
                  className="card rounded-box grid grow p-8"
                  style={{ padding: "30px" }}
                >
                  <fieldset className="fieldset w-full">
                    <label
                      className="fieldset-legend"
                      htmlFor="inscricaoEstadual"
                    >
                      Inscrição Estadual
                    </label>
                    <input
                      type="text"
                      id="inscricaoEstadual"
                      className="input input-bordered w-full"
                      value={empresa.inscricaoEstadual}
                      onChange={(e) =>
                        setEmpresa({
                          ...empresa,
                          inscricaoEstadual: e.target.value,
                        })
                      }
                    />
                  </fieldset>
                </div>
              </div>
              <div className="flex w-full">
                <div
                  className="card rounded-box grid grow p-8"
                  style={{ padding: "30px" }}
                >
                  <fieldset className="fieldset w-full">
                    <label className="fieldset-legend" htmlFor="fone">
                      Telefone Principal
                    </label>
                    <IMaskInput
                      mask="(00) 0 0000.0000"
                      value={empresa.fone}
                      onAccept={(value) =>
                        setEmpresa({ ...empresa, fone: value })
                      }
                      className="input input-bordered w-full"
                      id="fone"
                    />
                  </fieldset>
                </div>
                <div
                  className="card rounded-box grid grow p-8"
                  style={{ padding: "30px" }}
                >
                  <fieldset className="fieldset w-full">
                    <label
                      className="fieldset-legend"
                      htmlFor="foneAlternativo"
                    >
                      Telefone Alternativo
                    </label>
                    <IMaskInput
                      mask="(00) 0 0000.0000"
                      value={empresa.foneAlternativo}
                      onAccept={(value) =>
                        setEmpresa({ ...empresa, foneAlternativo: value })
                      }
                      className="input input-bordered w-full"
                      id="foneAlternativo"
                    />
                  </fieldset>
                </div>
              </div>
              <div className="flex w-full">
                <div
                  className="card rounded-box grid grow p-8"
                  style={{ padding: "30px" }}
                >
                  <fieldset className="fieldset w-full">
                    <label className="fieldset-legend" htmlFor="site">
                      Site / URL
                    </label>
                    <input
                      type="text"
                      id="site"
                      placeholder="https://suaempresa.com.br"
                      className="input input-bordered w-full"
                      value={empresa.site}
                      onChange={(e) =>
                        setEmpresa({ ...empresa, site: e.target.value })
                      }
                    />
                  </fieldset>
                </div>
              </div>
              <div className="card rounded-box grid grow p-8" style={{ padding: '10px' }}>

    <fieldset className="fieldset w-full">

        <label className="fieldset-legend" htmlFor="imagem">
            Imagem do Produto
        </label>

        <input
            type="file"
            id="imagem"
            accept="image/*"
            onChange={handleImagemChange}
            className="file-input file-input-bordered w-full"
        />

    </fieldset>

    {/* Visualização da imagem selecionada */}
    {preview && (

        <div className="mt-4">

            <p className="text-sm font-semibold text-gray-600 mb-2">
                Pré-visualização da imagem:
            </p>

            <img
                src={preview}
                alt="Pré-visualização do produto"
                className="w-40 h-40 object-contain border border-gray-300 rounded-lg p-2"
            />

        </div>

    )}
{/* Visualização da imagem já cadastrada */}
    {!preview && produto.imagem && (

        <div className="mt-4">

            <p className="text-sm font-semibold text-gray-600 mb-2">
                Imagem cadastrada:
            </p>

            <img
                src={`/imagens_cadastradas/${produto.imagem}`}
                alt="Imagem do produto"
                className="w-40 h-40 object-contain border border-gray-300 rounded-lg p-2"
            />

        </div>

    )}

</div>

              <div className="flex w-full">
                <div
                  className="card rounded-box grid grow p-8"
                  style={{ padding: "30px" }}
                >
                  <div style={{ marginTop: "50px", textAlign: "left" }}>
                    <BackButton destino="/empresa" />
                  </div>
                </div>
                <div
                  className="card rounded-box grid grow p-8"
                  style={{ padding: "30px" }}
                >
                  <div style={{ marginTop: "50px", textAlign: "right" }}>
                    <SaveButton save={() => salvar()} />
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
