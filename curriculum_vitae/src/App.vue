<template>
  <div>
    <div id="profile-section">
      <ProfileCardComponent
        :personalInformation="profile.personalInformation"
        :address="profile.address"
        :links="profile.links"
        :profileImage="profile.profileImage"
      />
    </div>
    <p style="margin-left: 2%;text-align: left; font-size: 3em; font-weight: bold;"> Experiencia Laboral:</p>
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
          description: 'Trabajo para Telecom a traves de consultora',
          startDate: 'Abril 2012',
          endDate: 'Abril 2015',
          iconPath: 'https://media.licdn.com/dms/image/v2/C4D0BAQGgFXdSD8x7NQ/company-logo_100_100/company-logo_100_100/0/1656942508382?e=1766620800&v=beta&t=5DSezx93DiIjvKpqeQ1KfCxwWDQPXDMHecO3qtocw_E',
          expirencesDescription: 'Descripcion tareas en huenei khskfcns fwuhkushf isuh fuia hfuish fuiash fauh fauk hfakh fkau hfuia hfiahfiuse heuiwfh aukfiua fi'
        },
        {
          title: "SSr Sofware Development",
          description: 'Desarrollo de APPs Android',
          startDate: 'Febrero 2017',
          endDate: 'Agosto 2018',
          iconPath: 'https://media.licdn.com/dms/image/v2/D4D0BAQHabs_ih_a2Mw/company-logo_100_100/company-logo_100_100/0/1714161758114/grupo_esfera_logo?e=1766620800&v=beta&t=V5QY1x3WrF6TTmImp5wR1suOh1-PRUYKPspy_iAvZdE',
          expirencesDescription: 'Descripcion tareas en Telecom'
        },
        {
          title: "SSr Sofware Development",
          description: 'Trabajo en StartUp',
          startDate: 'Noviembre 2018',
          endDate: 'Noviembre 2020',
          iconPath: 'https://media.licdn.com/dms/image/v2/C4E0BAQFqZnda3B2tSg/company-logo_100_100/company-logo_100_100/0/1631354439249?e=1766620800&v=beta&t=VeWqfiQ1PUh5sKSU4b_RSzHG6j_vhoocmEE9D1ps-bY',
          expirencesDescription: 'Descripcion tareas en Meli'
        },
        {
          title: "SSr Software Development",
          description: 'Desarrollo de iniciativas',
          startDate: 'Noviembre 2020',
          endDate:  'Agosto 2022',
          iconPath: 'https://media.licdn.com/dms/image/v2/D4D0BAQGBWvG8qkeDWA/company-logo_100_100/B4DZUUsRzCGcAU-/0/1739808906936/mercadolibre_logo?e=1766620800&v=beta&t=9bjq4QUs__V5-IRxtGtn5TkWzsU9BzKYUqSW0rVWk7E',
          expirencesDescription: 'Descripcion tareas en Meli'
        },
        {
          title: "Sr Software Development",
          description: 'Desarrollo de iniciativas',
          startDate: 'Agosto 2022',
          endDate:  'Abril 2025',
          iconPath: 'https://media.licdn.com/dms/image/v2/D4D0BAQGBWvG8qkeDWA/company-logo_100_100/B4DZUUsRzCGcAU-/0/1739808906936/mercadolibre_logo?e=1766620800&v=beta&t=9bjq4QUs__V5-IRxtGtn5TkWzsU9BzKYUqSW0rVWk7E',
          expirencesDescription: 'Descripcion tareas en Meli'
        },
        {
          title: "Project Leader",
          description: 'A cargo de un equipo de 5 personas',
          startDate: 'Abril 2025',
          iconPath: 'https://media.licdn.com/dms/image/v2/D4D0BAQGBWvG8qkeDWA/company-logo_100_100/B4DZUUsRzCGcAU-/0/1739808906936/mercadolibre_logo?e=1766620800&v=beta&t=9bjq4QUs__V5-IRxtGtn5TkWzsU9BzKYUqSW0rVWk7E',
          expirencesDescription: 'Descripcion tareas en Meli'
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