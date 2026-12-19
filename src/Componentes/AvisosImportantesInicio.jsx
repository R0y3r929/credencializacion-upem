import React from 'react'

const AvisosImportantesInicio = ({ setAvisoOpen }) => {
    return (
        <>
            <div className="aviso-credencializacion">
                <h2>Aviso importante</h2>
                <p style={{ lineHeight: '1.5rem', backgroundColor: '#f9f9f9', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}>
                    <text style={{ color: 'green', fontWeight: 'bold', fontSize: '1.2rem' }}>¡¡El periodo de credencializacion 27/1, Termino!!</text><br />
                    🔸Consulta el estatus de tu credencial en la sección de "Seguimiento de Credencial" si estas pendeinte de entrega y acude a recogerla en el área de Sistemas, no olvides llevar tu recibo de pago de credencial y pluma para firmar.
                </p>
                <p style={{ lineHeight: '1.5rem', backgroundColor: '#f9f9f9', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}>
                    🔸 <b>¡¡Felices fiestas!!</b> Reanudamos actividades el 2 de enero.
                </p>
                {/*<p style={{ color: 'black', fontStyle: 'italic', fontSize: '0.9rem', backgroundColor: '#f9f9f9', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}>
                    **Si tienes algun problema con el tramite de tu credencial acude directamente al área de Sistemas para que te puedan ayudar, no olvides llevar tu recibo de pago de credencial.
                </p>*/}
                <button className="btn-login" onClick={() => setAvisoOpen(false)}>
                    Entendido
                </button>
            </div>
        </>
    )
}

export default AvisosImportantesInicio
