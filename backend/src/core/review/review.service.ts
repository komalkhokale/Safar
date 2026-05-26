import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuthenticatedUser } from 'src/types';
import { CreateReviewDto } from './dto/create-review.dto';
import { ReviewEntity } from './entities/review.entity';

@Injectable()
export class ReviewService {
  constructor(
    @InjectRepository(ReviewEntity)
    private readonly reviewRepository: Repository<ReviewEntity>
  ) {}

  create(userId: string, payload: CreateReviewDto) {
    const review = this.reviewRepository.create({
      ...payload,
      userId
    });

    return this.reviewRepository.save(review);
  }

  findForReference(referenceType: string, referenceId: string) {
    return this.reviewRepository.find({
      where: {
        referenceType: referenceType as ReviewEntity['referenceType'],
        referenceId
      },
      relations: {
        user: true
      },
      order: {
        createdAt: 'DESC'
      }
    });
  }

  async delete(id: string, user: AuthenticatedUser) {
    const review = await this.reviewRepository.findOne({ where: { id } });
    if (!review) {
      throw new NotFoundException('Review not found');
    }

    if (user.role !== 'ADMIN' && review.userId !== user.id) {
      throw new ForbiddenException('You do not have permission to delete this review');
    }

    await this.reviewRepository.remove(review);
    return { message: 'Review deleted successfully' };
  }
}
