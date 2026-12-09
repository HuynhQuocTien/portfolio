import { contact } from '../../portfolio'
import './Contact.css'

const Contact = () => {
  if (!contact.email && !contact.phone) return null

  return (
    <section className='section contact center' id='contact'>
      <h2 className='section__title'>Get In Touch</h2>
      <p className='contact__desc'>
        Feel free to get in touch about a project, collaboration, or just to
        connect.
      </p>
      <div className='contact__actions center'>
        {contact.email && (
          <a href={`mailto:${contact.email}`}>
            <span type='button' className='btn btn--outline'>
              Email Me
            </span>
          </a>
        )}
        {contact.phone && (
          <a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}>
            <span type='button' className='btn btn--outline'>
              Call Me ({contact.phone})
            </span>
          </a>
        )}
      </div>
    </section>
  )
}

export default Contact
