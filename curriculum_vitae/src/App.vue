<template>
  <div>
    <p class="title-section"> Información Personal:</p>
    <div id="profile-section">
      <ProfileCardComponent
        :personalInformation="profile.personalInformation"
        :address="profile.address"
        :links="profile.links"
        :profileImage="profile.profileImage"
      />
    </div>
    <p class="title-section"> Experiencia Laboral:</p>
    <div id="experiences-section" class="card-list">
      <ExperienceJobCardComponent
        v-for="(card, index) in cards"
        :key="index"
        :title="card.title"
        :description="card.description"
        :startDate="card.startDate"
        :endDate="card.endDate"
        :iconPath="card.iconPath"
        :expirencesDescription="card.expirencesDescription"
      />   
    </div>
  </div>
</template>

<script>
import ExperienceJobCardComponent from './components/ExperienceJobCardComponent/ExperienceJobCardComponent.vue'
import ProfileCardComponent from './components/ProfileCardComponent/ProfileCardComponent.vue'


export default {
  name: 'App',
  components: {
    ExperienceJobCardComponent,
    ProfileCardComponent
  },
  data() {
    return {
      cards: [
        {
          title: "Smalltalk Development",
          description: 'Matenimiento de paragina web para Telecom a traves de consultora Huenei',
          startDate: 'Abril 2012',
          endDate: 'Abril 2015',
          iconPath: 'https://media.licdn.com/dms/image/v2/C4D0BAQGgFXdSD8x7NQ/company-logo_100_100/company-logo_100_100/0/1656942508382?e=1766620800&v=beta&t=5DSezx93DiIjvKpqeQ1KfCxwWDQPXDMHecO3qtocw_E',
          expirencesDescription: {
            tasks: 'Desarrollo y mantenimiento de aplicaciones web en empresa Telecom que se encargaba del cronograma del mantenimiento progresivo y correctivo de los equipo de telecomunicaciones.',
            skills: 'Smalltalk, HTML, CSS, JQuery, Sistema de versionado Monticello.',
            project: 'Sistema de mantenimiento telecom'
          }
        },
        {
          title: "SSr Sofware Development",
          description: 'Desarrollo APP Android Nativo en Java',
          startDate: 'Febrero 2017',
          endDate: 'Agosto 2018',      
          iconPath: 'https://media.licdn.com/dms/image/v2/C4E0BAQFqZnda3B2tSg/company-logo_100_100/company-logo_100_100/0/1631354439249?e=1766620800&v=beta&t=VeWqfiQ1PUh5sKSU4b_RSzHG6j_vhoocmEE9D1ps-bY',
          expirencesDescription: {
            tasks: 'Desarrollo de APP Android nativo en Java con Arquitectura MVP (Model-View-Presenter) para tomar pedidos en restaurante afiliados a bancos',
            skills: 'Java, Delphi, XML, APIs REST, Git, Metodologias Agiles.',
            project: 'Mobile Resto'
          }
        },
        {
          title: "SSr Sofware Development",
          description: 'Mantenimiento web Lojack de seguimiento de vehículos en tiempo real',
          startDate: 'Agosto 2018',
          endDate: 'Noviembre 2020',
          iconPath: 'https://media.licdn.com/dms/image/v2/D4D0BAQHabs_ih_a2Mw/company-logo_100_100/company-logo_100_100/0/1714161758114/grupo_esfera_logo?e=1766620800&v=beta&t=V5QY1x3WrF6TTmImp5wR1suOh1-PRUYKPspy_iAvZdE',
          expirencesDescription: {
            tasks: 'Desarrollo, mantenimiento y puesta en produccion de sistema Lojack para el monitoreo de vehiculos en tiempo real e integracion de nuevos proveedores.',
            skills: 'Apache Camel, C#, Java, XML, REST APIs, Git, Metodologias Agiles.',
            project: 'LoJack'
          }          
        },
        {
          title: "SSr Software Development",
          description: 'Desarrollo de microservicios, middle-ends y APP Android nativo en kotlin',
          startDate: 'Noviembre 2020',
          endDate:  'Agosto 2022',
          iconPath: 'https://media.licdn.com/dms/image/v2/D4D0BAQGBWvG8qkeDWA/company-logo_100_100/B4DZUUsRzCGcAU-/0/1739808906936/mercadolibre_logo?e=1766620800&v=beta&t=9bjq4QUs__V5-IRxtGtn5TkWzsU9BzKYUqSW0rVWk7E',
          expirencesDescription: {
            tasks: 'Desarrollo y puesta en porduccion de APP Android nativo con Java y Kotlin con Arquitectura MVVM y microservicios para la entrega de paquetes a clientes de Mercado Libre',
            skills: 'Java, Kotlin, Go, NodeJs, XML, APIs REST, Git, SCRUM, Kaban, DataDog, NewRelic',
            project: 'App Envios Extra'
          }
        },
        {
          title: "Sr Software Development",
          description: 'Desarrollo de microservicios, middle-ends y APP Android nativo en kotlin',
          startDate: 'Agosto 2022',
          endDate:  'Abril 2025',
          iconPath: 'https://media.licdn.com/dms/image/v2/D4D0BAQGBWvG8qkeDWA/company-logo_100_100/B4DZUUsRzCGcAU-/0/1739808906936/mercadolibre_logo?e=1766620800&v=beta&t=9bjq4QUs__V5-IRxtGtn5TkWzsU9BzKYUqSW0rVWk7E',
          expirencesDescription: {
            tasks: 'Desarrollo de APP Android nativo con Java y Kotlin con Arquitectura MVVM y microservicios para la entrega de paquetes a clientes de Mercado Libre. Coordinacion con equipos internos y externos. Integraciones con proveedores externos para validacion de datos de usuarios segun país de operación.',
            skills: 'Java, Kotlin, XML, APIs REST, Git, SCRUM, Kaban. Manejo de Jira',
            project: 'App Envios Extra'
          }
        },
        {
          title: "Project Leader",
          description: 'Lider de equipo de APPs de entregas de pedidos',
          startDate: 'Abril 2025',
          iconPath: 'https://media.licdn.com/dms/image/v2/D4D0BAQGBWvG8qkeDWA/company-logo_100_100/B4DZUUsRzCGcAU-/0/1739808906936/mercadolibre_logo?e=1766620800&v=beta&t=9bjq4QUs__V5-IRxtGtn5TkWzsU9BzKYUqSW0rVWk7E',
          expirencesDescription: {
            tasks: 'Liderazgo técnico, coordinación de equipo y gestión de proyectos en entorno ágil respondiendo a las necesidades del negocio. Supervisión de desarrollo de funcionalidades clave, en coordinacion con equipo de producto, negocio y operacion, y mentoría del equipo. Definición de nuevos objetivos, alcances y prioridades.',
            skills: 'Java, Kotlin, XML, APIs REST, Microservicios, Git, SCRUM, Kaban, BigQuery, Looker Studio',
            project: 'App Envios Extra'
          }
        } 
      ],
      profile: {
        personalInformation: {
          name: 'Denis David',
          lastName: 'Pérez Ramírez',
          birthDate: '20 de febrero de 1988',
          email: 'david.denis.perez.ramirez@gmail.com',
          telephone: '+56 9 3456 2664'
        },
        address: {
          street: 'San Guido',
          number: 2678,
          city: 'Puente Alto',
          state: 'Region Metropolitana'
        },
        links: {
          linkedin: 'https://www.linkedin.com/in/david-p%C3%A9rez-ram%C3%ADrez-058b42269/',
          github: 'https://github.com/daviddenisperezr'
        },
        profileImage: 'https://media.licdn.com/dms/image/v2/D4E03AQGxCrbp5fQy4g/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1678834056456?e=1766620800&v=beta&t=JGCuxTVn0rjLAWDGtyiB-6p9IJp9rqWCxys3vMZRYcE'
      }
    }
  }
}
</script>

<style src="@/style/App.css"></style>