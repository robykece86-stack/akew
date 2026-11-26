/* DompetFlow · mode pribadi (tanpa login)
   Data disimpan di localStorage browser yang membuka website ini.
   Pindah HP / laptop / browser? Pakai tombol Backup lalu Restore. */
(function(){
  var USER={name:'Saya',email:'pribadi'};
  window.ATF_AUTH={
    current:function(){return Promise.resolve(USER)},
    require:function(){return Promise.resolve(USER)},
    signOut:function(){return Promise.resolve()}
  };
})();
