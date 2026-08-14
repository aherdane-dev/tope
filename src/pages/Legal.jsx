import React from 'react';
import Hero from '../components/Hero';
import './Legal.css';
import { Helmet } from 'react-helmet-async';

export const AvisoLegal = () => {
  return (
    <div className="legal-page">
      <Helmet>
        <title>Aviso Legal | Tope Cruceros</title>
        <meta name="description" content="Aviso legal de Tope Cruceros. Información sobre propiedad intelectual, condiciones de uso y legislación aplicable." />
      </Helmet>
      <Hero 
        title="Aviso Legal"
        subtitle="Información legal de Tope Cruceros"
        backgroundImage={`${import.meta.env.BASE_URL}images/1.avif`}
      />
      <section className="legal-section">
        <div className="container">
          <div className="legal-content glass-card">
            <h2>1. Datos Identificativos</h2>
            <p>En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y Comercio Electrónico, se informa a los usuarios de los datos del titular de esta web:</p>
            <ul>
              <li><strong>Denominación Social:</strong> Tope Cruceros</li>
              <li><strong>Domicilio Social:</strong> Ronda Ramón Turró, 14, 08303 Mataró (Barcelona)</li>
              <li><strong>Teléfono:</strong> +34 930 081 439</li>
              <li><strong>Email:</strong> info@topecruceros.com</li>
            </ul>

            <h2>2. Objeto</h2>
            <p>La presente página web tiene como finalidad dar a conocer al público en general los servicios de asesoramiento y contratación de cruceros ofrecidos por Tope Cruceros.</p>

            <h2>3. Propiedad Intelectual e Industrial</h2>
            <p>Todos los contenidos de esta web (textos, fotografías, gráficos, imágenes, iconos, tecnología, software, links y demás contenidos audiovisuales o sonoros), así como su diseño gráfico y código fuente, son propiedad intelectual de Tope Cruceros o de terceros, sin que puedan ser cedidos al usuario ninguno de los derechos de explotación reconocidos por la normativa vigente.</p>

            <h2>4. Condiciones de Uso</h2>
            <p>El usuario se compromete a hacer un uso adecuado de los contenidos y servicios que Tope Cruceros ofrece a través de su sitio web, absteniéndose de emplearlos para actividades ilícitas o contrarias a la buena fe y al ordenamiento legal.</p>

            <h2>5. Legislación Aplicable</h2>
            <p>Las presentes condiciones se rigen por la legislación española. Para cualquier controversia que pudiera surgir, las partes se someten a los Juzgados y Tribunales de Barcelona.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export const Privacidad = () => {
  return (
    <div className="legal-page">
      <Helmet>
        <title>Política de Privacidad | Tope Cruceros</title>
        <meta name="description" content="Política de privacidad de Tope Cruceros. Información sobre tratamiento de datos personales, derechos y conservación." />
      </Helmet>
      <Hero 
        title="Política de Privacidad"
        subtitle="Protección de datos personales"
        backgroundImage={`${import.meta.env.BASE_URL}images/2.avif`}
      />
      <section className="legal-section">
        <div className="container">
          <div className="legal-content glass-card">
            <h2>1. Responsable del Tratamiento</h2>
            <ul>
              <li><strong>Responsable:</strong> Tope Cruceros</li>
              <li><strong>Dirección:</strong> Ronda Ramón Turró, 14, 08303 Mataró (Barcelona)</li>
              <li><strong>Email:</strong> info@topecruceros.com</li>
            </ul>

            <h2>2. Finalidad del Tratamiento</h2>
            <p>Los datos personales que nos facilites serán tratados con las siguientes finalidades:</p>
            <ul>
              <li>Gestionar tu solicitud de información o presupuesto.</li>
              <li>Enviarte comunicaciones comerciales sobre nuestros servicios, si has dado tu consentimiento.</li>
              <li>Gestionar la relación contractual derivada de la contratación de un crucero.</li>
            </ul>

            <h2>3. Legitimación</h2>
            <p>La base legal para el tratamiento de tus datos es:</p>
            <ul>
              <li>Tu consentimiento al rellenar y enviar nuestros formularios.</li>
              <li>La ejecución de un contrato de servicios turísticos.</li>
              <li>El interés legítimo en el envío de comunicaciones comerciales.</li>
            </ul>

            <h2>4. Destinatarios</h2>
            <p>Tus datos no serán cedidos a terceros, salvo obligación legal o necesidad contractual con las navieras correspondientes para la gestión de tu reserva.</p>

            <h2>5. Derechos</h2>
            <p>Puedes ejercer tus derechos de acceso, rectificación, supresión, portabilidad, limitación y oposición enviando un correo a <strong>info@topecruceros.com</strong>.</p>

            <h2>6. Conservación de Datos</h2>
            <p>Los datos personales se conservarán mientras se mantenga la relación comercial y durante el tiempo necesario para cumplir con las obligaciones legales aplicables.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export const Cookies = () => {
  return (
    <div className="legal-page">
      <Helmet>
        <title>Política de Cookies | Tope Cruceros</title>
        <meta name="description" content="Política de cookies de Tope Cruceros. Información sobre tipos de cookies utilizadas y cómo gestionarlas." />
      </Helmet>
      <Hero 
        title="Política de Cookies"
        subtitle="Uso de cookies en nuestro sitio web"
        backgroundImage={`${import.meta.env.BASE_URL}images/3.avif`}
      />
      <section className="legal-section">
        <div className="container">
          <div className="legal-content glass-card">
            <h2>1. ¿Qué son las Cookies?</h2>
            <p>Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo cuando visitas un sitio web. Permiten que el sitio recuerde tus acciones y preferencias durante un periodo de tiempo.</p>

            <h2>2. Tipos de Cookies que Utilizamos</h2>
            <table className="cookie-table">
              <thead>
                <tr>
                  <th>Tipo</th>
                  <th>Finalidad</th>
                  <th>Duración</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Técnicas</td>
                  <td>Necesarias para el funcionamiento del sitio</td>
                  <td>Sesión</td>
                </tr>
                <tr>
                  <td>Analíticas</td>
                  <td>Nos permiten medir el tráfico y analizar la navegación (Google Analytics)</td>
                  <td>2 años</td>
                </tr>
              </tbody>
            </table>

            <h2>3. ¿Cómo Gestionar las Cookies?</h2>
            <p>Puedes configurar tu navegador para aceptar o rechazar cookies. A continuación, te facilitamos los enlaces de gestión de cookies de los principales navegadores:</p>
            <ul>
              <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">Google Chrome</a></li>
              <li><a href="https://support.mozilla.org/es/kb/Borrar-cookies" target="_blank" rel="noopener noreferrer">Mozilla Firefox</a></li>
              <li><a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer">Safari</a></li>
              <li><a href="https://support.microsoft.com/es-es/help/4027947" target="_blank" rel="noopener noreferrer">Microsoft Edge</a></li>
            </ul>

            <h2>4. Actualización de esta Política</h2>
            <p>Tope Cruceros se reserva el derecho de modificar esta Política de Cookies en cualquier momento. Te recomendamos revisarla periódicamente.</p>
          </div>
        </div>
      </section>
    </div>
  );
};
