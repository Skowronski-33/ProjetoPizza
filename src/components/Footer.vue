<template>
    <footer id="footer">
        <div class="footer-content">
            <div class="footer-info">
                <h3>Make Your Pizza</h3>
                <p>A melhor pizzaria da cidade, feita do seu jeito.</p>
            </div>
            <div class="footer-contact">
                <h3>Contato</h3>
                <p>(11) 99999-9999</p>
                <p>Rua da Pizza, 123 - Centro</p>
            </div>
        </div>
        <div class="footer-bottom">
            <p>Make Your Pizza &copy; 2026</p>
        </div>
    </footer>
</template>

<script>
export default {
    name:"Footer"
}
</script>

<style scoped>
  #footer {
    background-color: var(--bg-secondary);
    border-top: 4px solid var(--bg-primary);
    color: var(--text-primary);
    padding: 2.5rem 5% 1rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    transition: all .2s ease-in-out;
  }

  .footer-content {
    display: flex;
    justify-content: space-between;   
    align-items: flex-start;   
    gap: 40rem;                 
    flex-wrap: wrap;
  }

  .footer-info, .footer-contact {
    flex: 1;
    min-width: 250px;
  }

  .footer-info h3, .footer-contact h3 {
    color: var(--primary);
    font-family: var(--font-heading);
    margin-bottom: 0.5rem;
  }

  .footer-info p, .footer-contact p {
    font-size: 0.95rem;
    margin-bottom: 0.4rem;
    color: #ccc;
  }

  .footer-bottom {
    border-top: 1px solid var(--border-color);
    width: 100%;
    padding-top: 1rem;
    text-align: center;
    font-size: 0.85rem;
    color: #888;
  }
</style>
