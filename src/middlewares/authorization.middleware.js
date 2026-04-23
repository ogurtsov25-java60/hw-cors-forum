import postService from "../services/post.service.js";


class Authorization {
    hasRole(role) {
        return (req, res, next) => req.principal.roles.includes(role.toUpperCase().trim()) ? next() : res.status(403).json({message: 'Access denied'});
    }

    isOwner(paramName = "author", role = null) {
        const nameRole = role ? role.toUpperCase().trim() : null;
        return (req, res, next) => {
            const isOwner = req.params[paramName] === req.principal?.userName;
            const hasRole = nameRole ? req.principal?.roles?.includes(nameRole) : false;
            return isOwner || hasRole ? next() : res.status(403).json({ message: "Access denied" });
        };
    }

    isPostAuthor(postIdParam = "id", role = null) {
        const nameRole = role ? role.toUpperCase().trim() : null;
        return async (req, res, next) => {
            try {
                const post = await postService.getPostById(req.params[postIdParam]);
                const isAuthor = post?.author === req.principal?.userName;
                const hasRole = nameRole ? req.principal?.roles?.includes(nameRole) : false;
                return isAuthor || hasRole ? next() : res.status(403).json({ message: "Access denied" });
            } catch (e) {
                return next(e);
            }
        };
    }

}

export default new Authorization();