using System;
using Microsoft.EntityFrameworkCore;
using Skinet.Core.Entities;
using Skinet.Core.Interfaces;

namespace Skinet.Infrastructure.Data;

public class GenericRepository<TEntity>(StoreContext context) : IGenericRepository<TEntity> where TEntity : BaseEntity
{
    private readonly DbSet<TEntity> dbset = context.Set<TEntity>();
    public void Add(TEntity entity)
    {
        dbset.Add(entity);
    }

    public async Task<int> CountAsync(ISpecification<TEntity> spec)
    {
        var query = dbset.AsQueryable();

        query = spec.ApplyCriteria(query);
        return await query.CountAsync();
    }

    public bool Exists(int id)
    {
        return dbset.Any(x => x.Id == id);
    }

    public async Task<TEntity?> GetByIdAsync(int id)
    {
        return await dbset.FindAsync(id);
    }

    public async Task<TEntity?> GetEntityWithSpec(ISpecification<TEntity> spec)
    {
        return await ApplySpecification(spec).FirstOrDefaultAsync();
    }

    public async Task<TResult?> GetEntityWithSpec<TResult>(ISpecification<TEntity, TResult> spec)
    {
        return await ApplySpecification(spec).FirstOrDefaultAsync();
    }

    public async Task<IReadOnlyList<TEntity>> ListAllAsync()
    {
        return await dbset.ToListAsync();
    }

    public async Task<IReadOnlyList<TEntity>> ListAllAsync(ISpecification<TEntity> spec)
    {
        return await ApplySpecification(spec).ToListAsync();
    }

    public async Task<IReadOnlyList<TResult>> ListAllAsync<TResult>(ISpecification<TEntity, TResult> spec)
    {
        return await ApplySpecification(spec).ToListAsync();
    }

    public void Remove(TEntity entity)
    {
        dbset.Remove(entity);
    }

    public async Task<bool> SaveAllAsync()
    {
        return await context.SaveChangesAsync() > 0;
    }

    public void Update(TEntity entity)
    {
        dbset.Attach(entity);
        context.Entry(entity).State = EntityState.Modified;
    }

    private IQueryable<TEntity> ApplySpecification(ISpecification<TEntity> spec)
    {
        return SpecificationEvaluator<TEntity>.GetQuery(dbset.AsQueryable(), spec);
    }

    private IQueryable<TResult> ApplySpecification<TResult>(ISpecification<TEntity, TResult> spec)
    {
        return SpecificationEvaluator<TEntity>.GetQuery<TEntity, TResult>(dbset.AsQueryable(), spec);
    }
}
