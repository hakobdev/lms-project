import { Star } from "lucide-react";

type RatingStarsProps = {
  val: number;
  size?: number;
};

const RatingStars: React.FC<RatingStarsProps> = ({ val, size = 13 }) => {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => {
        const isFilled = i < Math.round(val); // stars less than rating are filled

        return (
          <Star
            key={i}
            size={size}
            className={
              isFilled ? "text-yellow-400 fill-yellow-400" : "text-gray-400"
            }
          />
        );
      })}
    </div>
  );
};

export default RatingStars;
