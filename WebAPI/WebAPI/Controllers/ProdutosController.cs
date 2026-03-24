using Microsoft.AspNetCore.Mvc;
using WebAPI.Models;

namespace WebAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProdutosController : ControllerBase
    {
        private readonly AppDbContext _context;
        public ProdutosController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public ActionResult<List<Produto>> GetAll()
        {
            var produtos = _context.Produtos.ToList();
            return Ok(produtos);
        }

        [HttpGet("{id}")]
        public ActionResult<Produto> GetById(int id)
        {
            var produto = _context.Produtos.Find(id);
            return produto == null ? NotFound("Produto não encontrado no banco.") : Ok(produto);
        }

        [HttpPost]
        public IActionResult Create(Produto novoProduto)
        {
            _context.Produtos.Add(novoProduto);
            _context.SaveChanges();
            return CreatedAtAction(nameof(GetById), new { id = novoProduto.Id }, novoProduto);
        }

        [HttpPut("{id}")]
        public IActionResult Update(int id, Produto produtoAtualizado)
        {
            var produtoNoBanco = _context.Produtos.Find(id);

            if (produtoNoBanco == null)
                return NotFound("Produto não encontrado.");

            produtoNoBanco.Nome = produtoAtualizado.Nome;
            produtoNoBanco.Preco = produtoAtualizado.Preco;

            _context.SaveChanges();

            return NoContent();
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var produto = _context.Produtos.Find(id);
            if (produto == null) return NotFound();

            _context.Produtos.Remove(produto);
            _context.SaveChanges();
            return NoContent();
        }
    }
}