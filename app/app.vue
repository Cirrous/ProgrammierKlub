<template lang="pug">
    Header
    div.test
      img(src="assets/under-construction.jpg")
    p Chris muss die Website noch fertig programmieren :)
    NuxtLayout
      NuxtPage

</template>

<style>
.test {
  display: flex;
}
img {
  margin: 20px auto;
  width: 90vw;
  max-width: 400px;
}

p {
  text-align: center;
}
</style>
