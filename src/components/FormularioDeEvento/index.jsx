import './formulario-evento.estilos.css'
import { CampoDeEntrada } from "../CampoDeEntrada";
import { CampoDeFormulario } from "../CampoDeFormulario";
import { Label } from "../Label";
import { TituloFormulario } from "../TituloFormulario";
import { Select } from '../Select';
import { Botao } from '../Botao';

export function FormularioDeEvento({ aoSubmeter, temas }) {
  function aoFormSubmetido(formData) {
    console.log("Opa, ta na hora de criar um novo evento", formData)
    const evento = {
      capa: formData.get('capa'), // https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_1.png',
      tema: temas.find(function (item) {
        return item.id == formData.get('tema')
      }),
      data: new Date(formData.get('dataEvento')),
      titulo: formData.get('nomeEvento')
    }
    aoSubmeter(evento)
  }

  return (
    <form className="form-evento" action={aoFormSubmetido}>
      <TituloFormulario>
        Preencha para criar um evento:
      </TituloFormulario>
      <div className="campos">
        <CampoDeFormulario>
          <Label htmlFor="nomeEvento" >
            Qual o nome do evento?
          </Label>
          <CampoDeEntrada
            type="text"
            id="nomeEvento"
            placeholder="Summer dev hits"
            name="nomeEvento"
          />
        </CampoDeFormulario>
        <CampoDeFormulario>
          <CampoDeFormulario>
            <Label htmlFor="capa" >
              Qual o endereço da imagem de capa?
            </Label>
            <CampoDeEntrada
              type="text"
              id="capa"
              placeholder="http://..."
              name="capa"
            />
          </CampoDeFormulario>
          <CampoDeFormulario></CampoDeFormulario>
          <Label htmlFor="dataEvento" >
            Data do evento
          </Label>
          <CampoDeEntrada
            type="date"
            id="dataEvento"
            name="dataEvento"
          />
        </CampoDeFormulario>
        <CampoDeFormulario>
          <Label htmlFor="tema">
            Tema do evento
          </Label>
          <Select id="tema" name="tema" itens={temas} />
        </CampoDeFormulario>


      </div>
      <div className="acoes">
        <Botao>
          Criar Evento
        </Botao>
      </div>

    </form>
  )
}