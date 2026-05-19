import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post, PostDocument } from './schemas/post.schema';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
  constructor(@InjectModel(Post.name) private postModel: Model<PostDocument>) {}

  async create(createPostDto: CreatePostDto): Promise<PostDocument> {
    const post = new this.postModel(createPostDto);
    return post.save();
  }

  async findAll(): Promise<PostDocument[]> {
    return this.postModel
      .find({ isDeleted: false })
      .sort({ createdAt: -1 })
      .exec();
  }

  async findOne(id: string): Promise<PostDocument> {
    const post = await this.postModel
      .findOne({ _id: id, isDeleted: false })
      .exec();
    if (!post) throw new NotFoundException(`Publicación ${id} no encontrada`);
    return post;
  }

  async update(
    id: string,
    updatePostDto: UpdatePostDto,
  ): Promise<PostDocument> {
    const post = await this.postModel
      .findOneAndUpdate({ _id: id, isDeleted: false }, updatePostDto, {
        returnDocument: 'after',
      })
      .exec();
    if (!post) throw new NotFoundException(`Publicación ${id} no encontrada`);
    return post;
  }

  async remove(id: string): Promise<{ message: string }> {
    const post = await this.postModel
      .findOneAndUpdate(
        { _id: id, isDeleted: false },
        { isDeleted: true },
        { returnDocument: 'after' },
      )
      .exec();
    if (!post) throw new NotFoundException(`Publicación ${id} no encontrada`);
    return { message: 'Publicación eliminada correctamente' };
  }
}
