using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Authentication;
using System.Security.Claims;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Skinet.Core.Entities;

namespace Skinet.Extensions;

public static class ClaimsPrincipalExtensions
{
    public static async Task<AppUser> GetUserByEmail(this UserManager<AppUser> userMgr, ClaimsPrincipal user)
    {
        var userToReturn = await userMgr.Users.FirstOrDefaultAsync(x => x.Email == user.GetEmail())
            ?? throw new AuthenticationException("User not found");
        return userToReturn;
    }

    public static async Task<AppUser> GetUserByEmailWithAddress(this UserManager<AppUser> userMgr, ClaimsPrincipal user)
    {
        var userToReturn = await userMgr.Users.Include(x => x.Address).FirstOrDefaultAsync(x => x.Email == user.GetEmail())
            ?? throw new AuthenticationException("User not found");
        return userToReturn;
    }
    public static string GetEmail(this ClaimsPrincipal user)
    {
        var email = user.FindFirstValue(ClaimTypes.Email) ?? throw new AuthenticationException("Email claim not found");
        return email;
    }

}
