<template>
    <div id="profile-component">
      <RoundedImageComponent 
        :image="profileImage"
      />
      <div class="profile-card">
        <p> <b>Nombre:</b> {{personalInformation.name}} {{personalInformation.lastName}}</p>
        <p> <b>Direccion:</b> {{address.street}} {{address.number}}, {{address.city}}, {{address.state}}</p>
        <p> <b>Fecha de nacimiento:</b> {{personalInformation.birthDate}}</p>
        <p> <b>Telefono:</b> {{personalInformation.telephone}}</p>
        <p> <b>Email: </b>{{personalInformation.email}}</p>
        <p> <b>Enlaces: </b> </p>

        <ul>
          <ol><a target="_blank" :href="links.linkedin">Linkdin</a></ol>
          <ol><a target="_blank" :href="links.github">GitHub</a></ol>
        </ul>
      </div>
    </div>
</template>

<script>
import ProfileCardComponentData from './ProfileCardComponentData.js'
export default ProfileCardComponentData 
</script>

<style scoped src='./ProfileCardComponentStyle.css'></style>
