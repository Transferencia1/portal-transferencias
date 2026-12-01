/* Dados do projeto Supabase do Portal de Transferências */
window.PORTAL_CONFIG = {
  supabaseUrl: 'https://cwdjtesvlxyzbyzkmwlz.supabase.co',
  supabaseAnonKey: 'sb_publishable_fIzxVZvOYm78j1Q-y5PLSw_EE99Xd18'
};

/* Confere o editor pela função portal_quem_sou do banco */
(function () {
  if (!window.supabase || !supabase.createClient) return;
  var criar = supabase.createClient;
  supabase.createClient = function (u, k, o) {
    var c = criar(u, k, o), deTabela = c.from.bind(c);
    c.from = function (t) {
      if (t !== 'portal_editores') return deTabela(t);
      var q = {
        select: function () { return q; },
        eq: function () { return q; },
        maybeSingle: async function () {
          var r = await c.rpc('portal_quem_sou');
          if (r.error) return { data: null, error: r.error };
          return { data: r.data && r.data.editor ? { email: r.data.email } : null, error: null };
        }
      };
      return q;
    };
    return c;
  };
})();
