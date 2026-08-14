import { useState } from 'react'
import { conteudos } from './traducoes' // ⬅️ Importamos aqui!
import './App.css'

function App() {
  const [idioma, setIdioma] = useState('pt')
  const t = conteudos[idioma]

  const alternarIdioma = () => {
    setIdioma(idioma === 'pt' ? 'en' : 'pt')
  }

  return (
    <>
      <header className="navbar">
        <div className="logo-site">{t.logo}</div>
        <nav>
          <ul>
            <li><a href="#apresentacao">{t.menuSobre}</a></li>
            <li><a href="#formacao">{t.menuFormacao}</a></li>
            <li><a href="#projetos">{t.menuProjetos}</a></li>
            <li><a href="#experiencia">{t.menuExperiencia}</a></li>
            <li><a href="#habilidades">{t.menuHabilidades}</a></li>
            <li><a href="#contatos">{t.menuContato}</a></li>
            <li>
              <button onClick={alternarIdioma} className="btn-idioma">
                {t.btnIdioma}
              </button>
            </li>
          </ul>
        </nav>
      </header>

      <section id="centro">
        <div>
          <h1>{t.nome}</h1>
        </div>
      </section>

      <section id="apresentacao">
        <div id="sobre-mim">
          <h2>{t.tituloSobre}</h2>
          <p>{t.textoSobre}</p>
        </div>
        <div id="social">
          <h2>{t.tituloSocial}</h2>
          <p>{t.textoSocial}</p>
          <h4>{t.tituloInteresses}</h4>
          <ul>
            {t.interesses.map((interesse, index) => (
              <li key={index}>
                <a href="#" className="btn-tag">{interesse}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="formacao">
        <div id="formacao-content">
          <h2>{t.tituloFormacao}</h2>
          <h4><b>{t.curso1}</b></h4>
          <p>{t.ufpe}</p>
          <p>2026 -</p>
          <h4><b>{t.curso2}</b></h4>
          <p>{t.ufpe}</p>
          <p>2019 - 2024</p>
        </div>
      </section>

      <section id="projetos">
        <div id="projetos-content">
          <h2>{t.tituloProjetos}</h2>
          
          <section className="item-card">
            <h4><b>Destelado</b></h4>
            <span className="tag-disciplina">{t.tagDestelado}</span>
            <p>{t.descDestelado}</p>
            <a 
              className="btn-tag" 
              href="https://github.com/davdsales/Destelado" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              {t.btnDestelado}
            </a>
          </section>

          <section className="item-card">
            <h4><b>Cuidar.Recife</b></h4>
            <span className="tag-disciplina">{t.tagCuidar}</span>
            <p>{t.descCuidar}</p>
            <a 
              className="btn-tag" 
              href="https://drive.google.com/file/d/1wDyyeNohyvPtrCgIKA2xARiE94LUDS5n/view" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              {t.btnCuidar}
            </a>
          </section>
        </div>
      </section>

      <section id="experiencia">
        <div id="experiencia-content">
          <h2>{t.tituloExperiencia}</h2>
          
          <article className="item-card">
            <h4><b>{t.exp1Cargo}</b></h4>
            <h5><a href='https://www.hemobras.gov.br/' target='_blank' rel='noopener noreferrer'>Hemobrás - Empresa Brasileira de Hemoderivados e Biotecnologia</a></h5>
            <p>{t.exp1Desc}</p>
          </article>

          <section className="item-card">
            <h4><b>{t.exp2Cargo}</b></h4>
            <h5><a href='https://www.ufpe.br/agencia' target='_blank' rel='noopener noreferrer'>Universidade Federal de Pernambuco - UFPE</a></h5>
            <p>{t.exp2Desc}</p>
          </section>

          <section className="item-card">
            <h4><b>{t.exp3Cargo}</b></h4>
            <h5><a href='https://racoescantoria.com/' target='_blank' rel='noopener noreferrer'>Júnior Rações</a></h5>
            <p>{t.exp3Desc}</p>
          </section>

          <section className="item-card">
            <h4><b>{t.exp4Cargo}</b></h4>
            <h5><a href='https://gridestrategia.com.br/' target='_blank' rel='noopener noreferrer'>Grid Design e Estratégia</a></h5>
            <p>{t.exp4Desc}</p>
          </section>
        </div>
      </section>
      
      <section id="habilidades">
        <div id="habilidades-content">
          <h2>{t.tituloHabilidades}</h2>
          <ul>
            {t.habilidades.map((habilidade, index) => (
              <li key={index}>
                <a href="#" className="btn-tag">{habilidade}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contatos">
        <div id="contatos-content">
          <h2>{t.tituloContatos}</h2>
          
          <div className="contatos-botoes">
            <a 
              href="https://linkedin.com/in/devertonsales" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-tag"
            >
              💼 LinkedIn
            </a>

            <a 
              href="https://github.com/davdsales" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-tag"
            >
              🐙 GitHub
            </a>

            <a 
              href="mailto:davidevertonsales@gmail.com" 
              className="btn-tag"
            >
              ✉️ E-mail
            </a>
            
            <a 
              href="https://davidsales.my.canva.site/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-tag"
            >
              {t.btnPortfolio}
            </a>
          </div>
        </div>
      </section>

      <section id="spacer"></section>
    </>
  )
}

export default App