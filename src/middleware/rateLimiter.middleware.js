const requests = new Map();

export const rateLimiter = (req, res, next) => {
  const ip = req.ip;
  const now = Date.now();

  if (!requests.has(ip)) {
    requests.set(ip, { count: 1, start: now });
    return next();
  }

  const data = requests.get(ip);

  if (now - data.start < 60000) {
    if (data.count >= 15) {
      return res.status(429).json({
        error: "Too many requests, please try again later",
      });
    }
    data.count++;
  } else {
    requests.set(ip, { count: 1, start: now });
  }

  next();
};
